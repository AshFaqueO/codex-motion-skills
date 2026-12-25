# Production, timing and recovery

Use Python 3.12 or later, Node.js with npm, FFmpeg and FFprobe on PATH. Use Chrome, set CHROME to the full executable path, or install the bundled browser with `npx playwright install chromium` from the project folder. Use a browser with WebGL2 for Orbit. GL=swiftshader selects its slower software mode. The renderer opens a local loopback server for the project while capturing. Projects are executable code. Run only trusted scenes.

## Recordings

1. Store the master separately. Set the project duration in reel.json and script.json to the spoken sentences. Use UTF-8 JSON. Local word alignment uses the English Parakeet model. Other languages require reviewed word times using the same interchange format.
2. In a private Python environment install `numpy sherpa-onnx`, adding `scipy soundfile` for the mix. Use this interpreter for the following commands. Run `python CLI model PROJECT` once per project. This fetches about 482 MB from the upstream release, checks the archive digest and extracts it. For a batch reuse a verified models folder by copying it to each project. No narration is uploaded.
3. Run `python CLI align PROJECT --voice PATH`. It converts a working copy to mono 44.1 kHz, creates audio/vo.words.json, and selects audio/vo.wav. Check timing around numbers, names and retakes. Unmatched words can be interpolated. Edit the JSON when needed. Entries have w, s and e for text, start seconds and end seconds. A manually timed project can use that file plus a project-relative WAV path in reel.json under audio. The CLI rebuilds caption data at preview and render time.
4. Set shot boundaries from word onsets. If the take is longer than the requested cut, resolve pacing before rendering. Preserve the original file. For shorter takes, leave intentional room for the reveal. Rendering pads the end of shorter audio.
5. To use the bundled procedural score and effects, set cuts to an ascending array of shot starts including zero. Set variation to an integer from 1 through 10. Optional score and effects gains default to 0.22 and 0.7. Run `python CLI mix PROJECT` after alignment. It writes audio/mix.wav and selects it. For voice only, set audio to audio/vo.wav. Re-aligning resets the selection to voice only. Adjust mix.py per story.
6. Verify the final render. The export uses 30 fps H.264 with AAC. The default six-second samples contain a silent audio track. A successful decode does not establish artistic quality or accurate captions.

## Troubleshooting

- An interrupted new project can resume with `npm ci --ignore-scripts --no-fund --no-audit` in its root after checking the files were copied.
- For missing model files, check PROJECT/models for a complete extracted directory named sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8. If a model was manually copied, verify provenance and license. Leave existing directories intact.
- For mismatched length, inspect reel.json, the end of the last shot, and the actual narration duration. For mistimed captions, check the script against the take before re-aligning.
- For a batch, render one project per numbered take. Keep a simple manifest with filenames, duration, style, status and any issues. Use different output names for revisions. Never mark a failed or unreviewed render as ready.
- The Ink CLI uses the native full-video option. The underlying renderer also supports individual shot segments. Orbit can take several minutes per short. Judge progress from captured frame counts, and avoid launching more GPU jobs when the machine is saturated.
