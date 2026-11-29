"""Build one or more service explainers.
  python3 make.py <slug> [<slug> ...]          full build -> out/<slug>/{explainer.mp4,captions.vtt,poster.jpg}
  python3 make.py --preview <slug> scene:t ...   still frames for checking
"""
import asyncio, json, os, subprocess, sys, time
import numpy as np, soundfile as sf
from playwright.async_api import async_playwright
from videos import config, script, speakable

FPS = 30
_K = None
def kokoro():
    global _K
    if _K is None:
        from kokoro_onnx import Kokoro
        _K = Kokoro("/home/claude/video/kokoro/kokoro-v1.0.onnx", "/home/claude/video/kokoro/voices-v1.0.bin")
    return _K

def voice(slug):
    d = f"work/{slug}/vo"; os.makedirs(d, exist_ok=True)
    durs = {}
    cache = f"{d}/durations.json"
    old = json.load(open(cache)) if os.path.exists(cache) else {}
    for key, text in script(slug):
        txtf = f"{d}/{key}.txt"
        if os.path.exists(txtf) and open(txtf).read() == text and key in old:
            durs[key] = old[key]; continue
        audio, sr = kokoro().create(speakable(text), voice="af_heart", speed=0.98, lang="en-us")
        idx = np.where(np.abs(audio) > 0.01)[0]
        if len(idx): audio = audio[max(0, idx[0] - int(.05 * sr)): idx[-1] + int(.12 * sr)]
        sf.write(f"{d}/{key}.wav", audio, sr); open(txtf, "w").write(text)
        durs[key] = round(len(audio) / sr, 2)
    json.dump(durs, open(cache, "w"))
    return durs

def plan(slug, durs):
    n = len(config(slug)["sections"])
    mins = {"intro": 5.6, "what": 7.5, "overview": 3.4 + 0.2 * n, "benefits": 5.0, "industries": 4.8, "end": 6.0}
    out, start = [], 0.0
    for key, _ in script(slug):
        lead = 1.0 if key == "intro" else 0.5
        tail = 1.8 if key == "end" else 0.8
        D = max(mins.get(key, 5.0), lead + durs[key] + tail)
        D = round(D * FPS) / FPS
        out.append(dict(name=key, D=D, start=start, vo_at=start + lead)); start += D
    return out

async def open_stage(b, slug):
    open("cfg.js", "w").write("window.CFG=" + json.dumps(config(slug)) + ";")
    pg = await b.new_page(viewport={"width": 1920, "height": 1080})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto("file:///home/claude/video2/stage2.html"); await pg.evaluate("window.ready")
    return pg, errs

async def render(b, slug, pl):
    d = f"work/{slug}/scenes"; os.makedirs(d, exist_ok=True)
    pg, errs = await open_stage(b, slug)
    for sc in pl:
        n = round(sc["D"] * FPS); tmp = f"{d}/{sc['name']}.tmp.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
        for i in range(n):
            await pg.evaluate(f"render('{sc['name']}', {i / FPS}, {sc['D']})")
            ff.stdin.write(await pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close()
        if ff.wait() == 0: os.replace(tmp, f"{d}/{sc['name']}.mp4")
        else: raise RuntimeError(f"ffmpeg failed {slug} {sc['name']}")
    await pg.close()
    if errs: print("page errors", slug, errs[:3])

def package(slug, pl, durs):
    w, o = f"work/{slug}", f"out/{slug}"; os.makedirs(o, exist_ok=True)
    open(f"{w}/concat.txt", "w").write("".join(f"file 'scenes/{s['name']}.mp4'\n" for s in pl))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{w}/concat.txt", "-c", "copy", f"{w}/video_only.mp4"], check=True)
    total = sum(s["D"] for s in pl); ins, filt = [], []
    for i, s in enumerate(pl):
        ins += ["-i", f"{w}/vo/{s['name']}.wav"]; ms = int(s["vo_at"] * 1000)
        filt.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms},apad[a{i}]")
    filt.append("".join(f"[a{i}]" for i in range(len(pl))) + f"amix=inputs={len(pl)}:normalize=0,atrim=0:{total:.3f},loudnorm=I=-16:TP=-1.5:LRA=11[out]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *ins, "-filter_complex", ";".join(filt), "-map", "[out]", "-ac", "2", "-c:a", "aac", "-b:a", "160k", f"{w}/vo.m4a"], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{w}/video_only.mp4", "-i", f"{w}/vo.m4a", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "copy", "-shortest", "-movflags", "+faststart", f"{o}/tmp.mp4"], check=True)
    os.replace(f"{o}/tmp.mp4", f"{o}/explainer.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "4.6", "-i", f"{o}/explainer.mp4", "-frames:v", "1", "-q:v", "3", f"{o}/poster.jpg"], check=True)
    def ts(x): return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{x % 60:06.3f}"
    lines = dict(script(slug)); vtt = ["WEBVTT", ""]
    for s in pl:
        a, b = s["vo_at"], s["vo_at"] + durs[s["name"]]
        parts = [p.strip() for p in lines[s["name"]].replace(". ", ".|").split("|") if p.strip()]
        tot, acc = sum(len(p) for p in parts), a
        for p in parts:
            e = acc + (b - a) * len(p) / tot; vtt += [f"{ts(acc)} --> {ts(e)}", p, ""]; acc = e
    open(f"{o}/captions.vtt", "w").write("\n".join(vtt))
    json.dump(dict(script=[t for _, t in script(slug)], seconds=round(total, 2)), open(f"{o}/meta.json", "w"))
    return total

async def main():
    args = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        if args[0] == "--preview":
            slug = args[1]; durs = voice(slug); pl = {s["name"]: s for s in plan(slug, durs)}
            pg, errs = await open_stage(b, slug); os.makedirs("pv", exist_ok=True)
            for spec in args[2:]:
                name, t = spec.split(":")
                await pg.evaluate(f"render('{name}', {t}, {pl[name]['D']})")
                await pg.screenshot(path=f"pv/{slug}_{name}_{t}.jpg", type="jpeg", quality=80)
            print("errors", errs)
        else:
            for slug in args:
                t0 = time.time(); durs = voice(slug); pl = plan(slug, durs)
                await render(b, slug, pl); total = package(slug, pl, durs)
                print(f"DONE {slug} {total:.1f}s video in {time.time() - t0:.0f}s", flush=True)
        await b.close()

asyncio.run(main())
