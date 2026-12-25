# Orbit scene guide

The demo in `src/shots.js` is a complete two-shot working project. Keep its timing.js re-export. It is generated from reel.json and the aligned words. Read src/anim.js for camera helpers, src/props.js for materials and effects, and src/human.js for joint controls.

Each entry in SHOTS has start and end seconds and a build function. Return a fresh stage, camera and deterministic update function. Build geometry once. Always derive motion from time. The renderer may seek directly to a preview frame.

```js
function detail({makeStage}) {
  const scene = makeStage({shadowSize: 3});
  const camera = cam(35);
  const object = new THREE.Mesh(
    new THREE.TorusGeometry(.51,.12,24,80),
    new THREE.MeshStandardMaterial({color:0xff922a,metalness:.6,roughness:.3})
  );
  object.position.y = 1.2;
  object.castShadow = true;
  scene.add(object);
  return {scene,camera,update(local,absolute) {
    object.rotation.y = local * 1.7;
    place(camera,[.4*Math.sin(local),1.55,5-.2*local],[0,1.2,0]);
    return {bloom:.36,dof:{focus:camera.position.distanceTo(object.position),aperture:.0016,maxblur:.004}};
  }};
}
```

Use distinct establishing, detail and consequence shots. Keep SHOTS contiguous from zero through DURATION. FADES accepts arrays of four seconds for a fade to black, hold and return. Never place a fade over the spoken payoff.

The native capture is 720 × 1280 with shadows, bloom and optional focus blur. Keep hero details above y 920. The CLI scales the finished capture to 1080 × 1920 with Lanczos. Report the distinction if native resolution matters. Test fast-moving objects at both ends and halfway through the path.
