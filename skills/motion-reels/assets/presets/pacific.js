import * as THREE from 'three';
import { makeHuman, standArmor } from './human.js';
import { gunArm, bullet, sword, shield, mace, arrow, bow, stand, glowSprite, sparks, streak, rippleOverlay } from './props.js';
import { materials } from './materials.js';
import { kf, lerp, smooth, easeOut, easeIn, easeInOut, range, clamp, V, cam, place, shake, ikArm } from './anim.js';

import './coastlines.js';
export {CAPTIONS,DURATION} from './timing.js';
export const FADES=[];
const ID=14;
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
function wreck(){
 let museum=[5,6,9].includes(idx),ship=idx===7||idx===8
 function vase(x,y,z,s,angle=0){
 let p=group(x,y,z);p.rotation.z=angle;p.scale.setScalar(s)
 let profile=[[.008,-.63],[.086,-.53],[.21,-.22],[.26,.084],[.238,.21],[.119,.30],[.10,.5],[.13,.522],[.13,.557],[.085,.56],[.074,.385],[.017,.25]]
 mesh(p,new THREE.LatheGeometry(profile.map(([a,b])=>new THREE.Vector2(a,b)),48),0xcd6230)
 for(let d of [-1,1]){
 let pts=[[.1,.436],[.205,.44],[.26,.38],[.25,.272],[.227,.186]].map(([a,b])=>V(d*a,b,0))
 mesh(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.029,12),0xd77d46)}
 for(let j of [0,1,2]){let ring=hoop(p,j==1?0xd9a158:0x783314,.257+j*.002,.009);ring.rotation.x=PI/2;ring.position.y=.101-.03*j}
 return p}
 if(ship){
 let boat=group(0,-.04,0)
 let hull=mesh(boat,new THREE.SphereGeometry(1,48,22,0,tau,Math.PI/2,Math.PI/2),0x974720);hull.scale.set(1,.32,.32)
 let deck=tube(boat,0xc9864b,0,.002,0,1,.023);deck.scale.z=.32;tube(boat,0x6f3415,0,.61,0,.029,1.36)
 let boom=tube(boat,0x713519,0,1.14,0,.02,1.37);boom.rotation.z=PI/2
 for(let j=0;j<9;j++){let g=new THREE.PlaneGeometry(.138,.78,4,20);let pos=g.attributes.position;for(let n=0;n<pos.count;n++)pos.setZ(n,.18*cos(pos.getY(n)*4));g.computeVertexNormals();mesh(boat,g,new THREE.MeshStandardMaterial({color:j%2?0xc53314:0xffefcf,side:THREE.DoubleSide}),(j-4)*.138,.726,.02)}
 for(let j=0;j<6;j++){let v=vase(j*.237-.58,.152,.17,.26);boat.attach(v)}
 tube(root,0x1784ad,0,-.45,0,12,.6)
 for(let j=0;j<80;j++){let b=box(root,pearl,0,-.141,2.4*sin(23*j),.22,.006,.021);go(t=>b.position.x=((j*3.46+t*.8)%5)-2.5)}
 go(t=>{boat.rotation.z=.07*sin(2*t);boat.position.y=-.043+.04*cos(t*2)});focus=1.64;dist=idx==7?6.8:5.93;yaw=idx==7?.86:-.59;orbit=-.52
 }else if(museum){
 let v=vase(0,0,0,1.49);go(t=>v.rotation.y=t*1.22)
 tube(root,0x20415e,0,-.989,0,.46,.13);tube(root,yellow,0,-.871,0,.11,.16)
 if(idx==6){for(let j=0;j<6;j++){let h=hoop(root,electric(yellow,1.5),.54,.009);h.rotation.x=PI/2;go(t=>h.position.y=.75*sin(t+j*.22))}}
 dist=idx==9?4.55:5.17;high=.16
 }else{
 space();scene.background=new THREE.Color(0x064466);scene.fog=new THREE.FogExp2(0x095e73,.086)
 let floor=box(root,0xb19868,0,-.81,0,22,.23,19)
 for(let j=0;j<92;j++)ball(root,0x626353,2.85*cos(j*3.724),-.726,2.5*sin(j*6.76),.05+.14*(.5+.5*sin(j)))
 for(let j=0;j<7;j++){let a=tau*j/7+.8;vase(.87*cos(a),-.32,.87*sin(a),.72,.35*cos(j)+.43)}
 vase(0,-.066,0,1.24,-.24)
 for(let j=0;j<37;j++){let b=ball(root,0x74dce2,1.2*sin(j*23),0,Math.sin(j*3),.009+.011*(1+cos(j)));go(t=>b.position.y=((j*1.3+.3*t)%3)-.7)}
 if(idx==3){for(let j=-3;j<=3;j++){let a=box(root,0x7f401e,j*.22,.33,0,.122,.04,1.29);go((t,p)=>{a.position.y=.35+.65*p;a.rotation.x=p*(j+1);a.scale.setScalar(1-smooth(p))})}}
 yaw=idx*.97;orbit=1.13;high=idx%2?.76:.29;dist=[6.68,6.5,5.85,6.64,5.34][idx]
 }}
function weather(){
 function cloud(x,y,z,s){let a=group(x,y,z);a.scale.setScalar(s);for(let i=0;i<7;i++)ball(a,pearl,.25*cos(i*5),.11*sin(5*i),.09*sin(i),.17)
 for(let j=0;j<14;j++){let v=tube(a,electric(0x289fff,1.6),.29*cos(j*4),0,.09*cos(j),.009,.086);go(t=>v.position.y=-.16-(t*1.1+.18*j)%.57)}
 return a}
 function arrow(par,x,y,z,d){let a=group(x,y,z,par);a.rotation.z=d*PI/2;tube(a,yellow,0,0,0,.026,.31);tube(a,yellow,0,.206,0,.001,.133,.087);return a}
 if(idx<2){
 let cup=group(0,-.2,0);tube(cup,pearl,0,-.49,0,.86,.068,.78);tube(cup,0x11a8ac,0,-.135,0,.62,.67,.44)
 let ear=hoop(cup,0x11a8ac,.235,.061);ear.position.x=.602;ear.position.y=-.07
 let lip=hoop(cup,pearl,.603,.034);lip.rotation.x=PI/2;lip.position.y=.21
 tube(cup,0x833717,0,.216,0,.572,.012)
 for(let j=0;j<4;j++){let ring=hoop(cup,0xc4732c,.51,.009);ring.rotation.x=PI/2;ring.position.y=.229;go(t=>ring.scale.setScalar(.1+.9*((t*.7+.25*j)%1)))}
 for(let j=0;j<3;j++){let a=arrow(root,0,.37+j*.125,0,-1);go(t=>a.position.x=-.7+.8*((t*1.5+j*.14)%1))}
 high=idx?.93:.48;dist=idx?4.09:5.77;focus=1.24
 }else if(idx==9||idx==7||idx==8){
 let earth=globe(root,0,-.24,0,.77,true);earth.rotation.y=-1.98
 for(let j=0;j<3;j++){let pts=Array.from({length:125},(_,h)=>{let a=tau*h/124;return V(.87*sin(a),.24*sin(3*a)+.075*j,.87*cos(a))})
 let v=mesh(earth,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),165,.018,8),electric(j==1?0xe77800:0xffcf44))
 go(t=>v.rotation.y=t*.83+j*.15)}
 let q=cloud(0,.73,.48,.73);go(t=>q.position.x=.413*sin(t))
 dist=idx==8?5.51:6.34
 }else{
 box(root,0x096eaf,0,-.28,0,1.88,.28,1.41)
 for(let j of [-1,1])for(let m=0;m<7;m++)tube(root,0x339444,j*(.904+.067*sin(m)),-.118,m*.21-.62,.13,.2,.18)
 for(let j=0;j<7;j++){let sea=box(root,0x28bdf5,0,-.126,j*.187-.56,1.49,.06,.15);go(t=>sea.position.y=-.126+.03*sin(t*4+j))}
 let pool=ball(root,0xff5a18,0,-.059,0,.52);pool.scale.set(.76,.166,1.15)
 let weather=cloud(0,.72,0,.74)
 let d=idx<5?1:-1
 for(let j=0;j<3;j++){let a=arrow(root,0,.189,j*.44-.31,d);go((t,p)=>{a.position.x=d*(.69-(j*.42+t*.75)%1.38);if(idx==4)a.scale.setScalar(1-.89*p)})}
 go((t,p)=>{pool.position.x=idx<4?-.43:idx==4?-.43+.23*p:idx==5?-.2+.61*smooth(p):.41;weather.position.x=pool.position.x;weather.visible=idx==6})
 high=.61;yaw=-.37;orbit=.65;dist=6.84
 }
}


if(ID===11)matter();else if(ID===13)wreck();else if(ID===14)weather();else orbitStory()
return {scene,camera,update(t){let p=clamp(t/len);for(let fn of actions)fn(t,p);let y=yaw+orbit*p,d=dist*(1-.12*p),h=high+.033*cos(t*2);place(camera,[sin(y)*d,focus+h*d,cos(y)*d],[0,focus,0],.018*sin(t*1.2));return {bloom:light,dof:{focus:camera.position.distanceTo(root.position),aperture:.0019,maxblur:.004}}}}
}


function shot0(ctx){return setup(ctx,0,3.04)}

function shot1(ctx){return setup(ctx,1,3.2800000000000002)}

function shot2(ctx){return setup(ctx,2,3.119999999999999)}

function shot3(ctx){return setup(ctx,3,2.7200000000000006)}

function shot4(ctx){return setup(ctx,4,3.4399999999999995)}

function shot5(ctx){return setup(ctx,5,4.4)}

function shot6(ctx){return setup(ctx,6,5.440000000000001)}

function shot7(ctx){return setup(ctx,7,4.0)}

function shot8(ctx){return setup(ctx,8,4.16)}

function shot9(ctx){return setup(ctx,9,6.399999999999999)}
export const SHOTS=[{start:0,end:3.04,build:shot0},{start:3.04,end:6.32,build:shot1},{start:6.32,end:9.44,build:shot2},{start:9.44,end:12.16,build:shot3},{start:12.16,end:15.6,build:shot4},{start:15.6,end:20.0,build:shot5},{start:20.0,end:25.44,build:shot6},{start:25.44,end:29.44,build:shot7},{start:29.44,end:33.6,build:shot8},{start:33.6,end:40,build:shot9}];