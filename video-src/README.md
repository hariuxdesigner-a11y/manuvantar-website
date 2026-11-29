# Service explainer videos: production files

Each folder holds everything needed to re-render one service explainer.

| File | Purpose |
|---|---|
| `script.json` | Voiceover script, one line per scene |
| `stage.html` | The animation: scenes drawn frame-by-frame in brand fonts and colours (`render(scene, t, duration)`) |
| `timing.py` | Scene durations, derived from the voiceover clip lengths |
| `preview.py` | Renders still frames for checking (`python3 preview.py '[["printing",3.5]]'`) |
| `render.py` | Renders every scene to MP4 via headless Chrome + ffmpeg |

## Voiceover

Generated with [Kokoro TTS](https://github.com/thewh1teagle/kokoro-onnx) (Apache 2.0, commercial use allowed),
female voice **af_heart**, speed 0.98. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the
[model-files-v1.0 release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into `kokoro/`, then:

```bash
pip install kokoro-onnx soundfile
python3 gen_vo.py                 # writes vo_k/*.wav + durations.json
VO_DIR=vo_k python3 render.py     # re-render scenes to match the new timing
```

To use a recorded human voiceover instead, put one WAV per scene in a folder with a `durations.json`, set `VO_DIR`, re-render and remux.

## Output

Final files go to `public/video/<service-slug>/` (`explainer.mp4`, `poster.jpg`, `captions.vtt`) and are referenced
from the service's `video` field in `content/services.ts`.
