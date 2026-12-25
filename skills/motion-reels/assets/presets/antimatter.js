import * as THREE from 'three';
import { makeHuman, standArmor } from './human.js';
import { gunArm, bullet, sword, shield, mace, arrow, bow, stand, glowSprite, sparks, streak, rippleOverlay } from './props.js';
import { materials } from './materials.js';
import { kf, lerp, smooth, easeOut, easeIn, easeInOut, range, clamp, V, cam, place, shake, ikArm } from './anim.js';

export {CAPTIONS,DURATION} from './timing.js';
export const FADES=[];
const ID=11;
const {sin,cos,PI}=Math, tau=2*PI
function setup({makeStage},idx,len){
const scene=makeStage({shadowSize:4}),camera=cam(36),actions=[]
const root=new THREE.Group();scene.add(root);root.position.y=1.28;
let dist=6.3,yaw=-.31,orbit=.68,high=.22,focus=1.21,light=.42
const go=f=>actions.push(f)
function group(x=0,y=0,z=0,parent=root){let o=new THREE.Group();parent.add(o);o.position.set(x,y,z);return o}
function mesh(parent,g,col,x=0,y=0,z=0,m=.1){let mat=col.isMaterial?col:new THREE.MeshStandardMaterial({color:col,roughness:.38,metalness:m});let o=new THREE.Mesh(g,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
const box=(p,c,x,y,z,w,h,d,m)=>mesh(p,new THREE.BoxGeometry(w,h,d),c,x,y,z,m)
const ball=(p,c,x,y,z,r,m)=>mesh(p,new THREE.SphereGeometry(r,40,26),c,x,y,z,m)
const tube=(p,c,x,y,z,r,h,r2=r,m)=>mesh(p,new THREE.CylinderGeometry(r,r2,h,48),c,x,y,z,m)
const hoop=(p,c,r,h=.01)=>mesh(p,new THREE.TorusGeometry(r,h,10,80),c)
const electric=(col,n=2)=>new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(n)})
function flare(p,color,s){let a=glowSprite(color,s);p.add(a);return a}
const yellow=0xffa122,pearl=0xf3f7ff,steel=0x7998b3,blue=0x0069d9,dark=0x18253c,red=0xeb3721,cyan=0x26edfd
function space(){scene.userData.sky.visible=false;scene.background=new THREE.Color(0x061024);scene.children.filter(x=>x.material?.isShadowMaterial).forEach(x=>x.visible=false);const pts=[];for(let j=0;j<1500;j++)pts.push(14*sin(j*54),14*cos(j*643.8),-6-12*(.5+.5*cos(j*88)));let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffecdf,size:.033})))}
function atom(parent,x,y,z,r,c,s){let a=group(x,y,z,parent);ball(a,c,0,0,0,r,.32);flare(a,c,r*4.8);if(s){box(a,pearl,0,0,r,1.05*r,.17*r,.04);if(s==1)box(a,pearl,0,0,r,.17*r,1.05*r,.04)}return a}
function trap(par,s,open){let a=group(0,0,0,par);a.scale.setScalar(s)
for(let i of [-1,1]){for(let j=0;j<4;j++)tube(a,[steel,blue,pearl,yellow][j],0,i*(.55+.095*j),0,.57+j*.024,.085,undefined,.67)
for(let j=0;j<14;j++){let x=cos(tau*j/14)*.53,z=sin(tau*j/14)*.53;tube(a,dark,x,i*.91,z,.034,.1)}}
for(let j=0;j<8;j++){let x=cos(tau*j/8)*.51,z=sin(tau*j/8)*.51;if(!open||z<.1)tube(a,steel,x,0,z,.039,1.27,undefined,.7)}
for(let j=-3;j<=3;j++){let o=hoop(a,electric(cyan),.42,.007);o.rotation.x=PI/2;go((t,p)=>o.position.y=j*.14+.043*sin(t*6+j))}
let v=atom(a,0,0,0,.16,red,-1);go((t)=>{v.position.y=.23*sin(t*3);v.rotation.y=-.36*sin(t*1.25)})
return a}
function lorry(){let v=group();v.position.y=-.38
box(v,dark,0,0,0,1.98,.14,.77);box(v,red,-.71,.24,0,.58,.38,.77);box(v,0x163957,-.69,.55,0,.48,.35,.74,.43);for(let xx of [-.918,-.46])for(let zz of [-.36,.36])box(v,red,xx,.55,zz,.045,.39,.045);box(v,red,-.69,.75,0,.57,.078,.8);box(v,steel,-1.02,.08,0,.09,.13,.79)
for(let j of [-1,1]){box(v,electric(0xffd092),-1.013,.26,j*.29,.04,.105,.14);box(v,red,-.926,.54,j*.36,.046,.4,.042);for(let x of [-.72,.39,.78]){let w=group(x,-.1,.385*j,v);w.rotation.x=PI/2;tube(w,0x101624,0,0,0,.174,.11);tube(w,steel,0,0,0,.093,.124);tube(w,dark,0,0,0,.05,.139)}}
let q=trap(v,.48);q.position.set(.31,.57,0);box(v,0xd4dde2,.28,.11,0,1.34,.074,.79)
box(root,0x55667b,0,-.726,0,30,.18,2.1)
for(let j=0;j<11;j++){let b=box(root,pearl,0,-.625,.7,.54,.01,.054);go(t=>b.position.x=(j+2.5*t)%11-5)}
go(t=>v.position.y=-.36+sin(t*17)*.008);yaw=idx==8?1.48:idx==9?-.33:.84;orbit=idx==9?.66:-.64;high=idx==8?.62:.36;dist=7.35}
function matter(){
if([0,1,7].includes(idx)){let a=trap(root,1,idx!==0);orbit=idx==0?1.5:.72;dist=idx==1?5.6:6.4;go(t=>a.rotation.y=sin(t*1.85)*.16)}
else if([3,8,9].includes(idx))lorry()
else{space();high=.08;light=.91
if(idx==5||idx==4){let a=atom(root,0,0,0,.36,red,-1),b=atom(root,0,0,0,.36,blue,1);b.visible=idx==5
let pulse=flare(root,0xffdc8c,1);let rays=[]
for(let j=0;j<37;j++){let v=box(root,electric(j%2?yellow:pearl,3),0,0,0,.025,.19,.025);v.rotation.z=j*2.4;rays.push(v)}
go((t,p)=>{let q=idx==5?clamp((p-.52)*3):0;let a1=idx==5?.57-.32*smooth(clamp(p*1.9)):0;a.position.x=-a1;b.position.x=a1;a.scale.setScalar(idx==4?1.6:1-smooth(q*2));b.scale.copy(a.scale);pulse.scale.setScalar(5*sin(q*PI));rays.forEach((v,j)=>{v.visible=q>0&&q<1;v.position.set(-sin(j*2.4)*q*2,cos(j*2.4)*q*2,q*cos(j))})})}
else{for(let j=0;j<92;j++){let v=atom(root,0,0,0,.025,red);go(t=>v.position.set(.48*sin(t+j*2.4),.71*cos(j*2.16+t),.38*cos(t+j*2.4)))}
for(let j=-4;j<=4;j++){let v=hoop(root,electric(cyan),.69,.012);v.rotation.x=PI/2;go(t=>v.position.y=.22*j+.04*sin(t*5+j))}}}}

if(ID===11)matter();else if(ID===13)wreck();else if(ID===14)weather();else orbitStory()
return {scene,camera,update(t){let p=clamp(t/len);for(let fn of actions)fn(t,p);let y=yaw+orbit*p,d=dist*(1-.12*p),h=high+.033*cos(t*2);place(camera,[sin(y)*d,focus+h*d,cos(y)*d],[0,focus,0],.018*sin(t*1.2));return {bloom:light,dof:{focus:camera.position.distanceTo(root.position),aperture:.0019,maxblur:.004}}}}
}


function shot0(ctx){return setup(ctx,0,3.84)}

function shot1(ctx){return setup(ctx,1,2.6400000000000006)}

function shot2(ctx){return setup(ctx,2,3.92)}

function shot3(ctx){return setup(ctx,3,3.5199999999999996)}

function shot4(ctx){return setup(ctx,4,2.959999999999999)}

function shot5(ctx){return setup(ctx,5,4.48)}

function shot6(ctx){return setup(ctx,6,3.84)}

function shot7(ctx){return setup(ctx,7,3.7600000000000016)}

function shot8(ctx){return setup(ctx,8,4.560000000000002)}

function shot9(ctx){return setup(ctx,9,6.479999999999997)}
export const SHOTS=[{start:0,end:3.84,build:shot0},{start:3.84,end:6.48,build:shot1},{start:6.48,end:10.4,build:shot2},{start:10.4,end:13.92,build:shot3},{start:13.92,end:16.88,build:shot4},{start:16.88,end:21.36,build:shot5},{start:21.36,end:25.2,build:shot6},{start:25.2,end:28.96,build:shot7},{start:28.96,end:33.52,build:shot8},{start:33.52,end:40,build:shot9}];