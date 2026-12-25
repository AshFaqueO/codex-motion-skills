# Motion Reels for Codex

Turn an idea or voice recording into a vertical animation. Codex writes the scenes, times the captions and renders the MP4 on your computer.

![Fifteen animated previews](docs/all-styles.gif)

## Try it in Codex

```text
$motion-reels Tell the story of a rescued kitten using my narration.wav and script.txt.
$motion-reels Show how pottery survives a shipwreck. Preview each shot before rendering.
$motion-reels Explain a solar eclipse in 20 seconds. Start with the view from space.
```

## Install in Codex

Download or clone this repository. Copy the **motion-reels** folder from **skills** into your personal [Codex skills directory](https://developers.openai.com/codex/skills/) or into `.agents/skills` inside a project. Keep all bundled files together.

From the root of the downloaded repository, run the appropriate command. Both examples stop if the target is already installed.

**PowerShell**

```powershell
$dest = Join-Path $HOME '.agents/skills/motion-reels'
if (Test-Path -LiteralPath $dest) { throw 'Motion Reels is already installed' }
New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
Copy-Item -LiteralPath ./skills/motion-reels -Destination $dest -Recurse
```

**macOS or Linux**

```sh
mkdir -p "$HOME/.agents/skills"
test ! -e "$HOME/.agents/skills/motion-reels" && cp -R skills/motion-reels "$HOME/.agents/skills/"
```

Open Codex and invoke `$motion-reels`. Restart Codex if it does not appear.

## Run a demo without a voice account

Use Python 3.12+, Node.js 20+ with npm, FFmpeg, FFprobe and Chrome. If your browser lives elsewhere, set the CHROME environment variable to its executable. 3D rendering requires WebGL2. Tested on Windows with Python 3.14 and Node 24. The other platforms have not been tested here.

Run these commands from the repository root. Use `python3` if your installation requires it.

```sh
python skills/motion-reels/scripts/reel.py doctor
python skills/motion-reels/scripts/reel.py new harbor
python skills/motion-reels/scripts/reel.py stills harbor --times 1,3,5
python skills/motion-reels/scripts/reel.py render harbor
python skills/motion-reels/scripts/reel.py verify harbor
```

Open `harbor/short.mp4`. Creating a project downloads the pinned npm dependencies. For a browser-free machine, install Playwright Chromium from the new project directory with `npx playwright install chromium`.

## What to expect

The gallery shows excerpts from finished animations. The package includes editable scene code and silent examples. Your audio and words supply the soundtrack and captions. You can describe your idea in plain language and let Codex choose a starting scene.

## From demo to original short

1. Choose a length in `reel.json` and write the exact spoken sentences as a JSON array in `script.json`.
2. For English captions, install the optional packages in a Python virtual environment and run the model and alignment commands below. The model command downloads a verified 482 MB archive. Keep the master recording outside the project.
3. Ask Codex to replace the example in [web/shots.js](skills/motion-reels/references/ink.md) or [src/shots.js](skills/motion-reels/references/orbit.md) with original shots timed to the aligned words. Changing the transcript alone leaves the demo visuals in place.
4. Preview every setup, then render. The optional mix command adds a synthesized score and sound effects using local Python instruments. To use voice alone, omit it.
5. Choose a fresh export name for each revision. The CLI refuses to overwrite existing MP4s.

```sh
python -m pip install numpy sherpa-onnx scipy soundfile
python skills/motion-reels/scripts/reel.py model harbor
python skills/motion-reels/scripts/reel.py align harbor --voice narration.wav
python skills/motion-reels/scripts/reel.py mix harbor
python skills/motion-reels/scripts/reel.py stills harbor
python skills/motion-reels/scripts/reel.py render harbor --out final.mp4
```

The output is 1080 Ã— 1920 at 30 fps in H.264 with an AAC track. Illustrated scenes render at delivery size. The 3D engine captures at 720 Ã— 1280 and upscales with Lanczos. The generated projects run JavaScript and Python locally. Only open trusted project code.

## Credits and scope

This independent Codex adaptation builds on [Artem Novitckiiâ€™s Claude Animation Skills](https://github.com/artemnovitckii/claude-animation-skills/tree/e225238a715e5533c0c8f1579eb159a2b849760a), used under the [MIT license](LICENSE). It uses the two upstream engines for narrated reels.

The Codex workflow, project commands, new demonstrations, audio cue controls, Windows path handling and verification steps are specific to this adaptation. The repository contains no private recordings, model weights, API keys or bundled Node installations. [Third-party notices](THIRD_PARTY.md) list dependency and font sources.
