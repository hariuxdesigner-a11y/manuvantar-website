"""Generate the voiceover with Kokoro TTS (Apache 2.0), female voice af_heart.
Model files: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Usage: python3 gen_vo.py  -> writes vo_k/<scene>.wav and vo_k/durations.json"""
import json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE, SPEED = os.environ.get("VOICE", "af_heart"), float(os.environ.get("SPEED", "0.98"))
k = Kokoro("kokoro/kokoro-v1.0.onnx", "kokoro/voices-v1.0.bin")
os.makedirs("vo_k", exist_ok=True)
durs = {}
for key, text in json.load(open("script.json")):
    audio, sr = k.create(text.replace("3D", "3-D"), voice=VOICE, speed=SPEED, lang="en-us")
    idx = np.where(np.abs(audio) > 0.01)[0]
    if len(idx): audio = audio[max(0, idx[0] - int(.05 * sr)): idx[-1] + int(.12 * sr)]
    sf.write(f"vo_k/{key}.wav", audio, sr); durs[key] = round(len(audio) / sr, 2)
json.dump(durs, open("vo_k/durations.json", "w")); print(durs)
