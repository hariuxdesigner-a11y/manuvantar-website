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

Generated with [Piper TTS](https://github.com/rhasspy/piper) (MIT) using the **LibriTTS high** voice
(`voice-en-us-libritts-high`, dataset licence **CC BY 4.0**, credit shown in the video and on the page), speaker 5:

```bash
echo "Your line" | python3 -m piper -m en-us-libritts-high.onnx -s 5 --noise-scale 0.5 --noise-w-scale 0.6 --length-scale 1.04 -f line.wav
```

To use a recorded human voiceover instead, replace the clips in `vo/`, re-run `timing.py` and `render.py`, and remux.

## Output

Final files go to `public/video/<service-slug>/` (`explainer.mp4`, `poster.jpg`, `captions.vtt`) and are referenced
from the service's `video` field in `content/services.ts`.
