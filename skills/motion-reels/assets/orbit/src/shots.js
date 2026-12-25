import * as THREE from 'three';
import {cam,place} from './anim.js';
import {glowSprite} from './props.js';
export {CAPTIONS,DURATION} from './timing.js';
export const FADES=[];
function orbit({makeStage},close){
 const scene=makeStage(),camera=cam(35);
 scene.userData.sky.visible=false;scene.background=new THREE.Color(0x090e29);
 const planet=new THREE.Mesh(new THREE.SphereGeometry(.67,64,48),new THREE.MeshStandardMaterial({color:0x2487ec,roughness:.56}));
 planet.position.y=1.3;scene.add(planet);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.98,.041,12,96),new THREE.MeshStandardMaterial({color:0xffbb47,metalness:.42}));
 ring.rotation.x=1.33;ring.rotation.y=.26;planet.add(ring);
 const orb=new THREE.Mesh(new THREE.SphereGeometry(.12,36,22),new THREE.MeshStandardMaterial({color:0xffdb81}));
 orb.add(glowSprite(0xff9320,.64));planet.add(orb);
 const stars=[];for(let i=0;i<750;i++)stars.push(Math.sin(i*73)*9,Math.cos(i*45)*9,-5-3*Math.cos(i*6));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xf5fcff,size:.024})));
 return {scene,camera,update(t,absolute){
  const a=absolute*1.85;
  orb.position.set(.98*Math.cos(a),.48*Math.sin(a),.91*Math.sin(a));
  planet.rotation.z=.3+.15*Math.sin(absolute);
  place(camera,close?[1.3-t*.52,1.77,4.6+.48*t]:[-.66+.35*t,2.9-.32*t,6.9-.25*t],[0,1.26,0]);
  return {bloom:.58,dof:{focus:camera.position.distanceTo(planet.position),aperture:.0018,maxblur:.004}};
 }};
}
export const SHOTS=[{start:0,end:3,build:ctx=>orbit(ctx,false)},{start:3,end:6,build:ctx=>orbit(ctx,true)}];
