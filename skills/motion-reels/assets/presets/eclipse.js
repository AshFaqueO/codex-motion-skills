import * as THREE from 'three';
import { makeHuman, standArmor } from './human.js';
import { gunArm, bullet, sword, shield, mace, arrow, bow, stand, glowSprite, sparks, streak, rippleOverlay } from './props.js';
import { materials } from './materials.js';
import { kf, lerp, smooth, easeOut, easeIn, easeInOut, range, clamp, V, cam, place, shake, ikArm } from './anim.js';

import './coastlines.js';
export {CAPTIONS,DURATION} from './timing.js';
export const FADES=[];
const ID=15;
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
function globe(par,x,y,z,s,earth=false){
 let a=group(x,y,z,par);a.scale.setScalar(s)
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;let ctx=canvas.getContext('2d')
 ctx.fillStyle=earth?'#216bd5':'#928f86';ctx.fillRect(0,0,1024,512)
 if(earth){for(let ring of window.land){
 ctx.beginPath();for(let j=0;j<ring.length;j+=2)ctx.lineTo((180+ring[j]/100)*1024/360,(90-ring[j+1]/100)*512/180)
 ctx.closePath();ctx.fillStyle='#65ae69';ctx.fill()}
 for(let j=0;j<135;j++){ctx.fillStyle='#ffffff57';ctx.beginPath();ctx.ellipse(512+512*sin(j*73),256+228*cos(j*14),17+11*cos(j*11),4+3*sin(j),.14*sin(j*44),0,tau);ctx.fill()}}
 else for(let j=0;j<3200;j++){let x=512+512*sin(j*43.13),y=256+253*cos(j*1.87),a=.7+13*Math.pow(.5+.5*sin(16.7*j),8);ctx.beginPath();ctx.arc(x,y,a,0,tau);ctx.fillStyle='#504e4c45';ctx.fill();ctx.strokeStyle='#e0dacb4a';ctx.stroke()}
 let map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace
 let obj=ball(a,new THREE.MeshStandardMaterial({map,roughness:.9}),0,0,0,1)
 go(t=>obj.rotation.y=t*(earth?.18:.07)+.21)
 return a
}
function ship(par){
 let a=group(0,0,0,par)
 tube(a,steel,0,0,0,.31,.59);tube(a,pearl,0,.5,0,.14,.4,.38)
 tube(a,dark,0,.73,0,.14,.09);tube(a,dark,0,-.37,0,.12,.21,.19)
 tube(a,yellow,0,.21,0,.334,.14);for(let j=0;j<4;j++){let b=group(0,0,0,a);b.rotation.y=tau*j/4;box(b,steel,.81,-.07,0,1.08,.052,.052)
 for(let n=0;n<4;n++){box(b,0x163a78,.66+n*.26,-.07,0,.245,.04,.45,.58);for(let m of [-1,0,1])box(b,steel,.66+n*.26,-.047,m*.14,.24,.006,.004)}}
 a.rotation.set(.82,.16,-.79);return a
}
function orbitStory(){
 space();yaw=-.07;orbit=.17;high=.02;dist=6.8;light=.75
 if(ID==12){
 if([0,3,4,8,9].includes(idx)){
 let earth=globe(root,-.85,-.62,0,.32,true),moon=globe(root,.24,.36,0,.445),o=ship(root);o.scale.setScalar(.16)
 let rings=[];for(let j=0;j<8;j++){let v=hoop(root,electric(cyan),.09,.006);v.rotation.set(.85,-.88,0);rings.push(v)}
 go((t,p)=>{let a=idx==9?.82+p*1.7:idx==3?2.4-p*1.84:.51+.57*p
 o.position.set(.24+.72*cos(a),.36+.72*sin(a),.07);o.rotation.y=t
 let d=o.position.clone().sub(earth.position)
 rings.forEach((v,j)=>{let q=(t*.55+j/8)%1;v.position.copy(earth.position).addScaledVector(d,q);v.visible=q>.16&&(q<.47||a>1.51);v.scale.setScalar(.48+q)})})
 if(idx==4){dist=5.3;focus=1.47}
 }else if(idx==1){let s=ship(root);s.scale.setScalar(.72);go(t=>s.rotation.y=t*.7);globe(root,0,-2.15,-1,1.65,true)}
 else if(idx==5||idx==6){
 let basket=ball(root,0xe66a1c,0,0,0,.61)
 for(let j=0;j<4;j++){let rim=hoop(basket,dark,.614,.011);rim.rotation.set(j==3?PI/2:0,j*1.05,0)}
 go(t=>basket.rotation.set(.35,t*.45,.2))
 let torch=group(-.88,-.61,0);torch.rotation.z=-.9;tube(torch,blue,0,0,0,.124,.56);tube(torch,steel,0,.28,0,.21,.18,.119);tube(torch,electric(0xffef99),0,.39,0,.2,.04);flare(group(0,.39,0,torch),0xffdf77,.97)
 if(idx==6){let scope=group(.79,.54,0);scope.rotation.z=-.97;tube(scope,pearl,0,0,0,.14,.74,.19);tube(scope,blue,0,-.4,0,.21,.09);tube(scope,steel,0,.47,0,.078,.27)}
 }else{globe(root,0,-2.48,0,2.36,true);let dish=group(0,.08,0);tube(dish,steel,0,-.11,0,.1,.72,.24)
 let top=group(0,.15,0,dish);mesh(top,new THREE.SphereGeometry(.62,50,22,0,tau,PI*.6,PI*.4),new THREE.MeshStandardMaterial({color:pearl,side:THREE.DoubleSide}),0,.49,0);tube(top,steel,0,.29,0,.021,.75);ball(top,red,0,.66,0,.064);go(t=>{top.rotation.z=sin(t*1.25)*.71;top.rotation.x=.42})}
 }else{
 if([0,1,8,9].includes(idx)){
 let sun=ball(root,electric(0xffc357,3),0,.1,-.9,.69)
 let halo=flare(sun,0xffd866,4.2);halo.position.z=.12
 let moon=ball(root,new THREE.MeshBasicMaterial({color:0x060913}),0,.1,.1,.612);let rim=hoop(moon,electric(0xffeed3,2.2),.611,.009)
 yaw=0;orbit=0;high=0;focus=1.38;dist=idx==9?5.1:6.8
 let rays=[];for(let j=0;j<80;j++){let a=j*2.4;let r=box(sun,electric(0xffc470,1.7),-.71*sin(a),.71*cos(a),0,.002,.12,.005);r.rotation.z=a;rays.push(r)}
 go((t,p)=>{moon.position.x=idx==0?.84*(1-smooth(p)):idx==1?-.61*p:idx==8?.28*(1-p):.015*cos(t);rays.forEach((v,j)=>v.scale.y=1.3+.8*sin(j+t*3))})
 if(idx<=1)globe(root,0,-2.48,-.6,1.82,true)
 }else if([2,3,7].includes(idx)){
 let moon=globe(root,0,-.67,-.85,1.06),o=ship(root);o.scale.setScalar(.37)
 go((t,p)=>{let a=.75+p*1.53;o.position.set(1.24*cos(a),1.4*sin(a)-.68,.16);o.rotation.y=.7*t;moon.rotation.y=t*.12});if(idx==7){dist=5.52;focus=1.72}
 }else{
 let b=ball(root,electric(0xffdc9e,3),0,0,-2,.51);flare(b,0xffb635,3.25)
 let coin=group();let metal=tube(coin,yellow,0,0,0,.31,.046,.31,.8);metal.rotation.x=PI/2
 let ring=hoop(coin,0xffce54,.263,.014);ring.position.z=.026;for(let j=0;j<20;j++)ball(coin,0xffdf62,.23*sin(tau*j/20),.23*cos(tau*j/20),.03,.012,.44)
 let symbol=box(coin,0xffd783,0,0,.045,.055,.24,.035);box(coin,0xffd783,-.018,.115,.045,.09,.03,.034)
 yaw=0;orbit=0;high=0;focus=1.28;go((t,p)=>{coin.position.z=idx==4?0:idx==5?p*2.95:2.95;coin.position.x=idx==4?-.75*(1-smooth(p)):0;coin.rotation.y=sin(t*2)*.16})}
 }
}

if(ID===11)matter();else if(ID===13)wreck();else if(ID===14)weather();else orbitStory()
return {scene,camera,update(t){let p=clamp(t/len);for(let fn of actions)fn(t,p);let y=yaw+orbit*p,d=dist*(1-.12*p),h=high+.033*cos(t*2);place(camera,[sin(y)*d,focus+h*d,cos(y)*d],[0,focus,0],.018*sin(t*1.2));return {bloom:light,dof:{focus:camera.position.distanceTo(root.position),aperture:.0019,maxblur:.004}}}}
}


function shot0(ctx){return setup(ctx,0,2.88)}

function shot1(ctx){return setup(ctx,1,3.2800000000000002)}

function shot2(ctx){return setup(ctx,2,5.199999999999999)}

function shot3(ctx){return setup(ctx,3,1.5200000000000014)}

function shot4(ctx){return setup(ctx,4,5.040000000000001)}

function shot5(ctx){return setup(ctx,5,3.759999999999998)}

function shot6(ctx){return setup(ctx,6,3.4400000000000013)}

function shot7(ctx){return setup(ctx,7,4.079999999999998)}

function shot8(ctx){return setup(ctx,8,5.680000000000003)}

function shot9(ctx){return setup(ctx,9,5.119999999999997)}
export const SHOTS=[{start:0,end:2.88,build:shot0},{start:2.88,end:6.16,build:shot1},{start:6.16,end:11.36,build:shot2},{start:11.36,end:12.88,build:shot3},{start:12.88,end:17.92,build:shot4},{start:17.92,end:21.68,build:shot5},{start:21.68,end:25.12,build:shot6},{start:25.12,end:29.2,build:shot7},{start:29.2,end:34.88,build:shot8},{start:34.88,end:40,build:shot9}];