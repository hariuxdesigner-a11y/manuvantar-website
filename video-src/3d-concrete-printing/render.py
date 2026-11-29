import asyncio, subprocess, os, sys, time
from playwright.async_api import async_playwright
from timing import plan
FPS = 30
only = sys.argv[1:]  # optional scene names
async def m():
    os.makedirs('scenes', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file:///home/claude/video/stage.html'); await pg.evaluate('window.ready')
        for sc in plan():
            if only and sc['name'] not in only: continue
            n = round(sc['D'] * FPS); tmp = f"scenes/{sc['name']}.tmp.mp4"
            ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
                                   '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),'-movflags','+faststart',tmp], stdin=subprocess.PIPE)
            t0=time.time()
            for i in range(n):
                await pg.evaluate(f"render('{sc['name']}', {i / FPS}, {sc['D']})")
                ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close(); rc = ff.wait()
            if rc == 0: os.replace(tmp, f"scenes/{sc['name']}.mp4")
            print(sc['name'], n, 'frames', f'{time.time()-t0:.0f}s', 'rc', rc, flush=True)
        await b.close()
asyncio.run(m())
