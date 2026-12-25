---
name: motion-reels
description: Create, animate, caption, preview and verify narrated vertical shorts locally. Use for 2D stick-figure stories, Three.js explainers, voiceover-synced reels and batches of MP4 videos. Includes runnable Ink and Orbit projects.
---

# Motion Reels

Make an editable project and a playable vertical MP4. The two bundled engines run locally under Node, Playwright and FFmpeg. Use the user's approved story, duration and voice. Keep supplied masters untouched.

## Style selectors

When the user writes `$motion-reels /wildlife` or names another listed style, treat the slash name as an argument in the request. Run `python CLI styles` for the current catalog and use the exact selector with `python CLI new PROJECT --style /wildlife`. A selector loads a 40-second editable example, including its cut list. Preserve the selected engine and adapt the scene code to the new story. If the user wants the sample itself, render it directly. The two short engine demos remain available as ink and orbit.

- `/wildlife` (ink) — Forest encounters, a field biologist and a magnified close-up
- `/treasure` (ink) — Metal detectors, falling coins and a chest reveal
- `/instant-photo` (ink) — A family snapshot, a darkroom and a developing print
- `/pompeii` (ink) — A volcanic eruption, an opening wardrobe and ancient jewelry
- `/ballpark` (ink) — A backyard raccoon, phone footage and a stadium screen
- `/monkey` (ink) — A baby monkey, a plush toy and a reunion with the troop
- `/gallery` (ink) — A hidden landscape, a gilded frame and a museum wall
- `/salvage` (ink) — A shipwreck, unusual cargo and a clue stamped on porcelain
- `/skyline` (ink) — Steel beams, a camera crew and a city far below
- `/deep-sea` (ink) — A descending camera, a passing shark and polar wildlife
- `/antimatter` (orbit) — A rotating particle trap, glowing charges and a moving truck
- `/orion` (orbit) — A lunar flyby, radio signals and a tracking dish
- `/shipwreck` (orbit) — Seabed pottery, a 3D inspection and a sailing vessel
- `/pacific` (orbit) — A cup of tea, animated winds and a rotating globe
- `/eclipse` (orbit) — A coin experiment, an orbiting spacecraft and a glowing corona

## Choose the production path

- **Ink** handles expressive characters, cartoon staging, camera moves and whip transitions. Read [Ink direction](references/ink.md).
- **Orbit** handles 3D objects, mechanisms, lighting, depth of field and camera paths. Read [Orbit direction](references/orbit.md).
- Read [production and recovery](references/production.md) for narration, batch work or a failed export.

Resolve `CLI` as the absolute path to `scripts/reel.py` beside this skill. Invoke it using Python 3.12 or later. Below, replace CLI and PROJECT with quoted paths. Use a fresh writable project outside the installed skill. Keep working files separate from final outputs.

## Workflow

1. Identify the intended audience, specific question, visual payoff, length and recording. If approval is pending, prepare the requested options and stop before production. When appropriate, check factual claims against reliable sources. For a batch, keep a numbered title and audio manifest and detect duplicate recordings.
2. Run `python CLI doctor` then `python CLI new PROJECT --style ink` or `--style orbit`. The latter command installs project-local dependencies. Never replace a working project to recover from an installation error.
3. Set `seconds` in PROJECT/reel.json. Use an integer number of 30 fps frames. Write PROJECT/script.json as a JSON list of sentences matching the take. For narration, follow the alignment instructions before setting shot boundaries. Preserve existing audio preferences. For a visual-only demo the provided six-second timeline works immediately.
4. **Author the story.** Replace the demonstration shots in PROJECT/web/shots.js or PROJECT/src/shots.js. Keep the native compositor and renderer. Start in motion, change shots at meaningful words, and show cause and effect. Vary distance, silhouettes and direction. Each setup should have one main action. Keep important details inside the central 80% of frame width and above the caption band. Avoid presenting a demo with swapped captions as a custom video.
5. Render `python CLI stills PROJECT --times 0.3,2.5,4.8`, changing the times to sample every setup and critical transition. Inspect the images. Correct framing, legibility, motion continuity and collisions. For a longer project use several sets of preview times.
6. Run `python CLI render PROJECT --out final.mp4`. Output names are relative to PROJECT. The command verifies frame count, duration, codecs and full decode. For an existing export, run `python CLI verify PROJECT --out final.mp4`. Check actual playback, voice intelligibility, captions and the ending. Report unverified parts explicitly.
7. Deliver the file and any requested editable project. Report the actual engine, duration and changes to voice timing. Keep local assets private unless the user explicitly authorizes sharing.
