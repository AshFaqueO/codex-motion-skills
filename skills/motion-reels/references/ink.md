# Ink scene guide

Read the demo in `web/shots.js` before replacing it. The renderer loads scripts in order through `web/index.html`. Place new reusable scenery in a script loaded before shots. Keep one global SHOTS array. Draw time is deterministic, and preview frames can be requested out of order.

```js
const SHOTS = [];
SHOTS.push({
  start: 0, end: 3, tr: 'whip',
  draw(ctx, lt, t) {
    const p = ease(clamp(lt / 3));
    const pose = {x: 540, y: 960, z: 1 + .09*p, r: 0};
    applyCam(ctx, pose, .1);
    drawSky(ctx);
    drawCloud(ctx, 250 + 18*t, 320, 160, 4);
    applyCam(ctx, pose, .6);
    drawSea(ctx, 880, t);
    applyCam(ctx, pose, 1);
    drawStick(ctx, {
      x: 460 + 90*p, y: 1210, s: 820, t,
      cols: PAL.blue, hat: 'none', bob: .014*Math.sin(5*t),
      arms: {L:[.3,-.2],R:[.4+1.6*p,.32]},
      face: {eyes:'wide',mouth:p<.5?'o':'grin'}
    });
  }
});
```

Append contiguous shots through exactly the target duration. Set tr to cut or whip for the transition out. In draw, lt starts at zero and t is absolute time. The rig origin is the feet. Vary limb angles and eye lines as actions change. For contact actions use the rig's prop callback in chars.js. Use lib.js for paths, particles, easing and text.

The compositor owns captions, grain, vignette and transition blur. Alignment provides web/words.js. Editing that file directly is temporary. Correct audio/vo.words.json for pronunciation or timing errors. In 1080 × 1920 coordinates keep the main action around x 100–980 and y 220–1210. Captions sit around y 1345. Avoid relying on the bottom quarter for important information.
