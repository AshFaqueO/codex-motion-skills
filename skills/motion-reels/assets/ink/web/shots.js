// Demo: three cuts. Replace this file for a new story. t is absolute, lt is local.
const SHOTS = [];
function seaSet(ctx,t,z) {
 const cam={x:540+22*Math.sin(t*2),y:955,z,r:.015*Math.sin(t*2)};
 applyCam(ctx,cam,.12);drawSky(ctx);drawSun(ctx,810,330,121,t);
 for(let i=0;i<4;i++) drawCloud(ctx,14*t+320*i-115,250+130*Math.sin(i*6.9),95,i+3);
 applyCam(ctx,cam,.45);drawSea(ctx,847,t);applyCam(ctx,cam,1);
}
SHOTS.push({start:0,end:2,tr:'whip',draw(ctx,lt,t){
 seaSet(ctx,t,1+.14*lt);drawShip(ctx,472+80*lt,964,1.07,t,{hull:'#8e4122',flag:'#da373a'});
 for(let i=0;i<4;i++)puff(ctx,170+i*80,992,40,(lt*1.5+.29*i)%1,'#fff',i);
}});
SHOTS.push({start:2,end:4,tr:'whip',draw(ctx,lt,t){
 seaSet(ctx,t,1+.08*lt);drawBulwark(ctx,1130,200);drawDeckFloor(ctx,1130,540);
 drawStick(ctx,{x:512,y:1320,s:920,cols:PAL.blue,hat:'sailor',t,
  headTilt:.15*Math.sin(t*4),bob:.018*Math.sin(6*t),face:{mouth:lt<1?'o':'grin',eyes:'wide',look:[.43,-.12],blink:clamp(1-16*Math.abs(lt-1.3))},
  arms:{L:[.4,-.45],R:[1.8+.3*Math.sin(t*8),.42]}});
 star5(ctx,841,509,51+19*Math.sin(t*6),t);
}});
SHOTS.push({start:4,end:6,tr:'cut',draw(ctx,lt,t){
 seaSet(ctx,t,1.22-.09*lt);drawShip(ctx,462+74*lt,968,1.05,t,{hull:'#964922',flag:'#db3322'});
 for(let i=0;i<9;i++){const a=t*.6+i*TAU/9;star5(ctx,540+355*Math.cos(a),725+335*Math.sin(a),22+9*Math.sin(a+t*4),a)}
}});
