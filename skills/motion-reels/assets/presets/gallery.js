const SHOTS=[];
(()=>{
const I=7;
let c,t,u,p,k,seed;
const {sin,cos,PI,abs,max,min,pow}=Math,T=2*PI,r=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296),cl=x=>max(0,min(1,x)),sm=x=>cl(x)**2*(3-2*cl(x)),ink='#211a26',cream='#ffe5ad',gold='#ffbf27',white='#fff6dc',rust='#c75532',teal='#267478',night='#19283c',bl='#102333'
function G(x,y,s,a,f,h=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,h);f();c.restore()}
function alpha(o,f){c.save();c.globalAlpha*=cl(o);f();c.restore()}
function style(b,w,l=ink){if(b){c.fillStyle=b;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=l;c.stroke()}}
function E(x,y,a,b,col,w=0,l){c.beginPath();c.ellipse(x,y,abs(a),abs(b),0,0,T);style(col,w,l)}
function B(x,y,a,b,col,w=0,d=0,l){c.beginPath();c.roundRect(x,y,a,b,d);style(col,w,l)}
function P(arr,col,w=0,l){c.beginPath();c.moveTo(arr[0],arr[1]);for(let j=2;j<arr.length;j+=2)c.lineTo(arr[j],arr[j+1]);if(col)c.closePath();style(col,w,l)}
function L(a,col=ink,w=3){P(a,null,w,col)}
function D(d,b,w=0,l=ink){let q=new Path2D(d);if(b){c.fillStyle=b;c.fill(q)}if(w){c.strokeStyle=l;c.lineWidth=w;c.stroke(q)}}
function grad(y,a,z,b){let q=c.createLinearGradient(0,y,0,z);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function glow(x,y,s,a,b='#00000000'){let q=c.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,a);q.addColorStop(1,b);B(x-s,y-s,2*s,2*s,q)}
function txt(x,y,a,n,col=white,font='Arial'){c.fillStyle=col;c.textAlign='center';c.font='bold '+n+'px "'+font+'"';c.fillText(a,x,y)}
function shine(x,y,s){G(x,y,s,0,()=>P([0,-20,3,-3,14,0,3,3,0,20,-3,3,-14,0,-3,-3],white))}
function clip(f){c.save();c.clip();f();c.restore()}
let cache=new Map()
function plate(key,fn){if(!cache.has(key)){let old=c,a=document.createElement("canvas");a.width=1320;a.height=2100;c=a.getContext('2d');c.scale(2,2);c.translate(60,45);c.lineCap=c.lineJoin='round';seed=I+key.length*37;fn();c=old;cache.set(key,a)}c.drawImage(cache.get(key),-60,-45,660,1050)}
function mountains(y,col){P([-90,y,...Array.from({length:25},(_,j)=>[j*32-80,y-130*r()]).flat(),680,y+230,-90,y+230],col)}
function leaf(x,y,s,a,col){G(x,y,s,a,()=>{D('M0 0Q-35 -25 5 -83Q32 -35 0 0',col,1.6);L([0,0,3,-55],ink+'70',1.5)})}
function oldWoods(){B(-80,-50,740,1100,grad(0,'#35545a',520,'#ffd989'));glow(365,305,245,'#fff3ad');E(365,305,69,69,'#ffedb4')
for(let j=0;j<4;j++)mountains(435+j*52,['#b79d6a','#8e895c','#5d7253','#364e43'][j])
B(-70,575,700,500,grad(570,'#a1934f',1000,'#173434'));D('M310 574 Q105 610 220 680 Q382 748 -70 883L-70 1040H460Q590 820 313 685 Q142 621 349 574',grad(580,'#f4cb77',990,'#895843'))
for(let i=0;i<140;i++)E(r()*680-60,580+r()*430,2+r()*20,r()*3,r()<.5?'#ffe09a55':'#23382755')
for(let j=0;j<22;j++){let x=j%2?r()*190-50:410+r()*210,y=560+r()*170,w=5+r()*35
P([x-w*1.8,y,x-w,y-60,x-2*w,-80,x+w,-80,x+w,y-30,x+w*1.6,y],j<12?'#454739':'#332b2a',2);L([x,y-18,x-w*.3,y-230,x+w*.4,-50],'#ffc77b35',5)
for(let n=0;n<6;n++)E(x+r()*120-60,r()*200,45+r()*65,40+r()*60,['#25382f','#374735','#182f31'][j%3],1)
for(let n=0;n<9;n++)leaf(x,y,r()*1.3+.25,r()*2.6-1.3,['#3b6546','#6c8541','#244733'][n%3])}
P([360,140,460,160,190,770,-20,700],'#ffec9d22');glow(365,290,200,'#ffe59667')}
function city(y=650){B(-80,-50,740,1100,grad(0,'#597a89',530,'#f8d397'));E(385,260,92,92,'#fff1c2')
for(let j=0;j<4;j++)for(let i=-1;i<10;i++){let x=i*82+r()*25,h=y+j*116-r()*300
let a=['#a49983','#7c7f77','#5c6870','#314150'][j];B(x+12,h-30,42,45,a,1);B(x,h,76,800,a,1);for(let b=0;b<4;b++)for(let z=h+12;z<990;z+=23)B(x+9+b*16,z,7,14,r()<.27?'#ffe6a18a':'#13213566')}}
function inside(type){let lab=type=='lab',wood='#60392d'
B(-80,-50,740,1100,grad(0,lab?'#1c3c48':'#452633',660,lab?'#56726b':'#966435'))
for(let x=-50;x<640;x+=29)for(let y=0;y<740;y+=37)P([x,y,x+3,y+6,x,y+12,x-3,y+6],'#ffd68524')
for(let i of [30,470]){B(i-34,155,135,510,wood,6);for(let j=0;j<5;j++){for(let n=0;n<8;n++){let h=35+48*r();B(i-25+n*14,252+100*j-h,13,h,['#a04430','#445f57','#936536'][n%3],2);B(i-24+n*14,237+100*j,10,3,gold)}B(i-38,252+100*j,143,12,'#8f5933',3)}}
B(118,86,302,480,wood,6);B(134,106,270,440,grad(110,'#518a95',500,'#ffe192'),4);E(310,274,58,58,'#fff4b4');for(let j=0;j<12;j++)B(138+j*22,389-95*r(),20,156,'#545058')
for(let x of [134,222,312,397])B(x,104,9,445,wood,2);for(let y of [231,386,540])B(133,y,270,11,wood,2)
for(let i of [1,-1])G(i==1?108:432,0,i,0,()=>{D('M-60 70H90Q92 210 3 422L44 635H-42Z',lab?teal:'#892d2b',4);L([55,85,23,266,-10,402],'#ffbd662f',10);B(-35,410,53,18,gold,3,7)},1)
B(14,56,510,15,'#ad783b',4,7);P([147,121,398,121,640,752,370,752],'#ffcb6924');glow(300,295,239,'#ffe67955')
B(-80,721,740,340,'#462731');for(let y=728;y<1060;y+=47)B(-80,y,740,46,'#794536',3);for(let i=-6;i<7;i++)L([270+i*62,720,270+i*140,1050])}
function desk(y=666){B(-80,y,740,420,grad(y,'#c38448',y+200,'#402629'),4);for(let j=0;j<10;j++)L([-70,y+j*j*5,630,y+j*j*5],'#361b21',2);for(let j=0;j<80;j++)E(r()*720-60,y+r()*400,5+40*r(),1,'#3d192437');B(-80,y+124,740,18,'#9b5736',4)}
function motes(water=false){seed=605;for(let i=0;i<55;i++){let x=(r()*630+14*sin(i+t*.85))-40,y=(r()*1100+2100-t*(water?48:15))%1100-60;E(x,y,r()*2+.7,r()*2+.7,water?'#bbffff7a':'#fff3ae90')}}
function shade(){let q=c.createRadialGradient(270,440,180,270,460,580);q.addColorStop(0,'#1b081000');q.addColorStop(1,'#0c0819a0');B(0,0,540,960,q)}
function limb(x,y,a,b,col,w){L([x,y,a,b],ink,w+6);L([x,y,a,b],col,w)}
function eyes(d,y,size,look=0,large=false){let blink=1-.96*cl((cos(2.4*t+.8)-.978)*48);for(let i of [-1,1]){let x=d*i+look
E(x,y,size,blink*size*(large?1.08:1.36),ink);if(blink>.5)E(x-size*.28,y-size*.44,size*.28,size*.28,white)}}
function pet(x,y,s,type='cat',walk=false,flip=1){G(x,y,s*flip,0,()=>{let cat=type=='cat',mon=type=='monkey'||type=='toy',toy=type=='toy',co=cat?'#ffae32':toy?'#db6731':mon?'#97604a':'#969690',light=mon?'#ffca95':'#fff0c3',bob=sin(t*(walk?10:3)+x*.005)*(walk?7:4)
if(!mon){let a=-45+sin(t*3)*18;D('M-34 -39 Q-112 -32 -94 '+a+' Q-84 '+(a-47)+' -106 '+(a-51),null,28,ink);D('M-34 -39 Q-112 -32 -94 '+a+' Q-84 '+(a-47)+' -106 '+(a-51),null,21,co);for(let j=0;j<3;j++)L([-103,a-j*18,-87,a-j*18-3],ink,8)}
E(-6,-43+bob,56,50,co,4);E(3,-32,32,28,light)
for(let i of [-1,1]){let d=walk?i*12*sin(9*t):0;E(i*34+d,-11+min(0,d*.5),19,13,co,3);E(i*49,-48+bob,13,19,co,3)}
G(7,-117+bob,1,sin(t*2+x*.005)*.11,()=>{for(let i of [-1,1])G(i*52,-26,i,sin(t*5)*.04,()=>{if(cat){P([-34,-18,10,-61,22,14],co,4);P([-14,-13,6,-45,11,0],'#aa5845')}else{E(10,5,mon?31:20,mon?34:23,co,4);E(11,6,16,20,mon?'#e9a177':ink)}},1)
E(0,0,75,62,co,4)
if(cat)for(let i=-2;i<=2;i++){E(i*18,-39+abs(i)*4,5,10,'#673d29');E(i*28,32-abs(i)*8,4,4,'#663421')}
if(mon){E(0,16,54,40,light);for(let i of [-1,1])E(i*23,-4,30,34,light)}
if(!cat&&!mon)for(let i of [-1,1])G(i*34,4,1,-i*.32,()=>E(0,0,38,23,ink))
for(let i of [-1,1]){E(i*28,-1,18,20,white,2);E(i*13,23,20,15,light)}
eyes(28,-1,14,4*sin(t*2),true);E(2,14,8,5,ink);D('M-10 27Q0 32 2 24 Q9 33 16 26',null,2.5)
if(!mon)for(let i of [-1,1])for(let j=0;j<2;j++)L([i*37,24+j*6,i*90,15+j*22],ink,2)})},s)}

function shadow(x,y,s){E(x,y,s,s*.16,'#140e1d60')}
function sparkle(x,y,s){for(let j=0;j<7;j++){let a=j*2.4+t*.17;shine(x+s*cos(a),y+s*sin(a),.55+.48*sin(j+t*4))}}
function dna(x,y,s){G(x,y,s,.2,()=>{for(let j=-12;j<13;j++){let a=sin(j*.37+t*2.6)*88;L([-a,j*19,a,j*19],cream,5);for(let h of [-1,1])E(a*h,j*19,11+h*cos(j*.37+t*2.6)*4,11+h*cos(j*.37+t*2.6)*4,h==1?'#63e1d0':gold,2)}})}
function farm(){B(-70,-60,740,1100,grad(0,'#478493',600,'#ffe093'));E(168,260,80,80,'#fff6ce');mountains(472,'#8c997d');mountains(529,'#526861');B(-70,544,750,500,grad(544,'#d6ab55',940,'#78422c'));for(let j=-9;j<=9;j++)P([290+j*33,548,290+j*163,1070,335+j*163,1070],'#4f282477')
B(320,444,130,106,'#953d27',4);P([298,450,385,380,467,450],'#43323a',4);B(361,473,47,77,'#512d29',3);L([364,477,405,545],cream,4);L([405,477,364,545],cream,4)
for(let j=0;j<500;j++){let x=r()*690-50,y=552+r()*470;L([x,y,x+r()*20-10,y-r()*39],r()<.45?'#f2bc5880':'#51292460',2)}}
function coin(x,y,s,a=0){G(x,y,s,a,()=>{E(0,4,50,50,'#576675',3);E(0,0,50,50,grad(-49,white,47,'#97acb7'),3);E(0,0,39,39,null,2,'#616276');for(let i=0;i<20;i++)E(44*cos(i*T/20),44*sin(i*T/20),2,2,'#555462');L([0,-30,0,30],'#666572',7);L([-29,0,29,0],'#666572',7);for(let i of [-1,1])for(let j of [-1,1])E(i*17,j*17,5,5,'#757d87');shine(-28,-28,.86)},s)}
function detector(x,y){G(x,y,1,.13*sin(4*t),()=>{L([0,0,-84,-187],ink,17);L([0,0,-84,-187],'#848886',9);B(-128,-199,81,37,teal,4,6);B(-112,-191,50,20,'#c3db70',2);E(0,0,70,23,null,13);E(0,0,70,23,null,5,'#6f8180');for(let j=0;j<3;j++)alpha(1-(u+j/3)%1,()=>E(0,10,74+50*((u+j/3)%1),25+31*((u+j/3)%1),null,4,white))})}
function chest(){B(57,429,426,286,'#69341f',5,30);for(let j=0;j<4;j++)B(72,451+j*57,394,51,'#8c4f2b',4,4);B(53,507,434,124,'#251720',5,6);for(let j=0;j<70;j++)coin(90+r()*360,538+r()*79,.38,r());B(56,586,428,160,'#93452b',5,12);for(let i of [100,415])B(i,586,34,160,gold,4);B(226,588,88,78,gold,4,14);E(270,625,12,17,ink)}
function silver(){base(k==8?'room':'field');shot(()=>{
if(k==0||k==3){person(146,665,1.38,'worker',3);detector(311+53*sin(t*3),697);coin(319,756,.43)}
if(k==1){B(-120,526,790,600,'#72432e',3);for(let j=0;j<19;j++)coin(73+94*(j%5),612+79*(j/5|0)-sm(2*p-j*.05)*110,.75,r()*2);sparkle(272,509,154)}
if(k==2){person(137,699,1.45,'worker',1);person(375,706,1.6,'boy',1,-1);G(297,447,1,.32,()=>B(-22,-47,44,94,night,5,10))}
if(k==4){person(166,703,1.56,'lab',3);detector(340+42*cos(t*3),699)}
if(k>=5&&k<=7){B(-110,611,760,550,'#673322');for(let j=0;j<106;j++){let x=r()*564-12,y=775-r()*(1-abs(270-x)/480)*(210+(k-5)*95);coin(x,y-680*(1-sm(p*3-j/55)),.61,r()+t*.16)}sparkle(270,501,170)}
if(k==8){desk();coin(273,469,2.75,t*.25);sparkle(265,457,158)}
if(k==9){chest();glow(270,555,200,'#fffda95a');sparkle(276,515,156)}
},k==5?1.23:1)}
function camera(x,y,s){G(x,y,s,.04*sin(t*3),()=>{B(-68,-79,73,40,'#372732',4,5);B(-95,-51,190,117,'#343844',5,8);B(-94,-36,187,11,'#c19967',2);B(43,-69,26,17,rust,3);E(0,10,60,60,'#c29253',4);E(0,10,48,48,night,4);E(0,10,32,32,'#376174',4);E(0,10,20,20,ink);E(-17,-9,11,10,white);B(-55,-71,35,17,'#97d7da',2)})}
function photo(x,y,s,a=0){G(x,y,s,a,()=>{B(-97,-123,194,253,white,3);B(-85,-108,170,187,'#b4d0b0',2);clip(()=>{E(53,-62,36,36,cream);person(0,132,.86,'kid',1)})})}
function flash(at){alpha(1-abs(u-at)*4,()=>B(-100,-200,800,1500,'#fff6df'))}
function instant(){base(k<2||k==9?'field':'room');shot(()=>{
if(k==0){person(254,646,1.75,'kid',1);camera(383,814-p*82,1.29);flash(3.9)}
if(k==1||k==9){person(378,693,1.61,'boy',3,-1);person(139,695,1.14,'kid',1);if(k==1)camera(317,570,.66);else photo(264,530,.62,-.14)}
if(k==2||k==6){desk();camera(270,505,1.94);sparkle(260,432,187)}
if(k==3||k==4){B(-100,-100,820,1300,'#520012ab');L([-80,290,618,260],ink,6);for(let j=-1;j<=1;j++){let x=264+j*225+sin(t)*14;G(x,434,1,j*.09+sin(t*2)*.04,()=>{B(-85,-140,170,213,'#e69a6a',4);alpha(k==3?.28:sm(p*1.8),()=>photo(0,-36,.86));B(-7,-182,19,74,gold,3)})}}
if(k==5||k==7){person(256,730,1.84,'lab',3);camera(262,590,.94);if(k==7){for(let j=0;j<5;j++)E(20+128*j,874+sin(j+t)*13,91,128,ink);flash(4.43)}}
if(k==8){camera(270,390,1.46);photo(270,443+189*sm(p*1.6),1.05,-.07);sparkle(270,576,168)}
})}
function wardrobe(v,coats=false){B(58,163,424,590,'#81432a',6,12);B(76,184,388,540,'#301f26',5);for(let j=0;j<3;j++)B(77,328+j*140,385,18,'#975834',4)
if(coats){for(let j=0;j<6;j++){let x=130+j*55;B(x-47,266,94,394,j%2?'#734837':'#af794b',4,45);for(let i=0;i<32;i++)L([x+r()*70-34,337+i*9,x+r()*55-31,358+i*9],'#311d2244',2)}painting(269,605,1,-.12)}
else{lamp(170,456,.72);neck(323,385,.38);B(112,586,144,16,'#8b8773',3,7);B(113,600,144,12,'#ac9261',3,6)}
for(let j of [-1,1])G(269+j*202,0,-j*(1-.96*sm(v)),0,()=>{B(0,184,201,544,'#924a2e',5,8);for(let a of [213,468])B(21,a,159,230,'#793c2b',4,8);E(169,454,14,14,gold,4)},1);B(35,140,470,43,'#a05a34',5,10)}
function lamp(x,y,s){G(x,y,s,0,()=>{E(-49,-53,34,28,null,13,gold);D('M-67 -58Q-55 8 31 -6L97 -81L17 -53Z','#b47430',4);E(-20,-54,44,14,gold,4);E(-20,-54,23,7,ink);glow(85,-106,88,'#ffc5529f');D('M78 -80Q59 -98 88 -134Q86 -115 97 -99Q103 -80 78 -80',cream,2)})}
function neck(x,y,s){G(x,y,s,.07*sin(t*2),()=>{E(0,0,112,147,null,7,gold);for(let j=0;j<24;j++){let a=T*j/24;G(112*cos(a),147*sin(a),1,a-PI/2,()=>{L([0,0,0,25],gold,6);E(0,27,12,16,[teal,rust,cream][j%3],4,'#efa648');E(-3,23,3,4,white)})}E(0,202,25,28,gold,4);shine(0,201,1)})}
function pompeii(){base(k==1?'field':'room');shot(()=>{
if(k==0||k==2)wardrobe(k==0?p*.38:sm(p*1.3))
if(k==1){P([-120,660,220,285,334,285,650,660],'#442b36',5);for(let j=0;j<36;j++)E(270+180*(r()-.5),289-r()*340-80*p,66,65,'#4d363c');for(let j=0;j<48;j++)E(r()*550,((r()+t*.28)%1)*940,4,7,gold);D('M216 281L340 285L429 506L323 350L275 420L239 311L125 437Z',rust);glow(268,276,210,'#ff6613bf')}
if(k==3){desk();lamp(206,633,2.1);G(389,570,1,.4,()=>{L([0,104,0,-115,27,104],ink,15);L([0,104,0,-115,27,104],'#c1b584',9)})}
if([4,7,9].includes(k)){B(-100,-100,800,1300,'#220d1da2');neck(270,k==7?240:440,k==7?1.94:1.4);sparkle(270,531,177)}
if(k==5||k==6){person(131,706,1.49,'woman',1);person(366,716,1.14,'kid',3,-1);neck(355,562+(k==6?70*sm(p):0),.23)}
if(k==8){person(270,716,1.81,'kid',3);neck(270,579,.38)}
})}
function stadium(){city();B(-60,341,670,450,'#2b3345',6);for(let j=0;j<14;j++)for(let n=0;n<27;n++)E(n*26-57,357+j*22,11,14,[cream,rust,'#96afa2',teal][r()*4|0],3);B(-80,681,760,380,'#538452');P([270,685,605,845,270,1034,-65,845],'#b17043',5,cream)
for(let a of [58,488]){B(a,122,12,224,ink);for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)E(a+33*i,116+j*32,17,17,white,3);glow(a,150,140,'#fff5b99c')}}
function screen(mon=false){G(270,451,1,.036*sin(t*2),()=>{B(-187,-281,374,563,ink,5,30);B(-169,-256,338,480,'#6a905b',2,17);clip(()=>{for(let j=0;j<13;j++)B(-180+j*32,42,32,220,'#855437',3);pet(0,137,1.52,mon?'monkey':'rac',true)});E(0,252,13,13,cream);for(let j=0;j<6;j++)G(144+sin(j+t*4)*18,140-((j*61+t*67)%345),.63,0,()=>D('M0 20Q-44 -6 -23 -19Q-9 -25 0 -11Q16 -32 27 -13Q35 -1 0 20','#ee6046',2))})}
function raccoon(){let st=[1,8,9].includes(k);base(st?'stadium':'woods');shot(()=>{
if(st){B(48,189,444,356,ink,8,7);B(65,207,410,311,'#417e69',3);pet(267,502,1.25,'rac',true);for(let j=0;j<5;j++){let x=20+j*125,y=912+sin(6*t+2*j)*29;limb(x,y-110,x-51,y-260,'#ad4b32',33);limb(x,y-110,x+51,y-260,'#ad4b32',33);E(x,y-94,74,92,'#252431',5)}}
else if(k==7)screen()
else if(k==5){B(-100,-100,750,1200,'#0e253cac');pet(270,693,2.04,'rac');alpha(.74+.2*sin(t*4),()=>{E(254,450,115,94,null,6,'#7af8ff');for(let j=0;j<6;j++)B(245+sin(j)*7,548+j*17,38,15,'#9bffff',2,6)})}
else{if(k==2||k==6)for(let j=-1;j<10;j++){let x=j*67;P([x,831,x,525,x+33,492,x+67,525,x+67,831],'#a46a3d',4);E(x+33,573,5,5,ink)}
if(k==2||k==6)B(-100,661,780,500,'#67402d',4);pet(k==6?40+p*478:268,688,k==2?1.22:k==6?1.32:2.08,'rac',k==6||k==3);if(k==4)sparkle(275,457,204)}
},k==3?1.24:1)}
function punch(){base(k==4||k==5?'lab':'woods');shot(()=>{
if(k==7)return screen(true)
if(k==4)person(392,715,1.49,'lab',1,-1)
if(k==8||k==9){for(let j=0;j<3;j++)pet(103+164*j,619+35*sin(j*2+t*5),j==1?1.04:.85,'monkey',true,j==2?-1:1);if(k==9){desk(705);pet(278,772,.86,'toy')}return}
if(k==5)person(128,696,1.66,'lab',3)
let x=k==6?123+277*p:k==5?387:k==4?155:270
pet(x,700,k==5||k==4?1.2:k==6?1.35:1.96,'monkey',k==6)
if(k!=3&&k!=4){let a=k==2?sm(1.8*p):0;pet(k==5?187+112*sm(p):x+49+a*92,703+(k==2?a*72:-32),k==5||k==6?.61:.92,'toy',false,-1);if(k<2){for(let d of [-1,1])limb(x+87*d,555,x+50*d+12,608,'#99634b',29)}}
if(k==3)sparkle(270,464,205)
},k==1?1.13:1)}
function painting(x,y,s,a=0){G(x,y,s,a,()=>{B(-156,-112,312,224,'#9b5730',5);B(-145,-101,290,202,gold,4);B(-130,-86,260,172,grad(-86,'#568fa4',10,'#ffcc91'),4);E(60,-42,26,26,cream);D('M-128 25Q-77 -51 -32 -15T128 -5V84H-128Z','#b05239');D('M-128 22Q-45 68 23 9T128 44V84H-128Z','#e28444');D('M-128 60Q-25 -4 66 58L128 32V84H-128Z','#67404b');D('M-120 72Q-13 22 61 72',null,5,'#f3b769')})}
function art(){base('room');shot(()=>{
if(k==0||k==1||k==9){wardrobe(k==1?p:k==9?1:0,true);person(101,784,1.26,'woman',1);return}
if(k==6){B(-60,156,680,678,'#e8c299');for(let j=0;j<3;j++)painting(271,276+213*j,.85);return}
if(k==7||k==8){B(4,118,532,649,k==7?'#455152':'#5a2934',6);painting(270,374,1.16);for(let d of [-1,1]){B(270+184*d-14,621,28,193,gold,4);E(270+184*d,620,24,24,gold,4)}D('M84 627 Q270 762 454 627',null,17,rust);return}
if(k==3){person(273,700,1.53,'kid');P([115,338,270,272,422,338,272,386],ink,3);L([419,338,419,434],gold,6);painting(262,646,.74)}
else{desk();painting(270,486,1.37,.09*sin(t));sparkle(270,472,208)}
},k==5?1.45:k==9?1.11:1)}
function sea(){B(-90,-70,780,1170,grad(-20,'#39989d',750,'#081932'));for(let j=0;j<16;j++){let x=r()*750;P([x,-55,x+r()*55,-55,x-185,831,x-359,831],'#8cf6ff0d')}mountains(789,'#163145');mountains(859,'#0d1b32');for(let j=0;j<70;j++)E(r()*720-60,798+r()*220,r()*49,r()*21,'#0b172b',2);glow(280,20,334,'#bafbf848')}
function ship(x,y,s,a){G(x,y,s,a,()=>{for(let j=-1;j<=1;j++){let x=j*110;L([x,37,x,-244+abs(j)*55],'#38232a',10);L([x-101,0,x,-218+abs(j)*52,x+96,0],ink,2);for(let n=0;n<2;n++)G(x,-187+n*93+abs(j)*31,1-abs(j)*.22,0,()=>{L([-63,0,67,0],ink,7);D('M-58 1Q-23 41 -70 76Q0 58 62 76Q94 34 53 0Z','#dbb77c',3)})}
P([-212,-29,-128,-5,120,-5,213,-43,147,62,-142,62],'#704031',5);L([-180,6,0,27,182,4],gold,5);for(let j=-4;j<5;j++)E(j*33,40,8,8,ink,1,gold)})}
function rock(x,y,s,a){G(x,y,s,a,()=>{P([-75,-49,-19,-88,48,-66,83,-23,61,44,15,71,-65,52,-91,1],'#675051',5);P([-75,-49,-19,-88,48,-66,5,-27,-22,-20],'#a27f64');P([5,-27,48,-66,83,-23,61,44,18,14],'#866250');for(let i=0;i<8;i++)E(62*cos(i*4),46*sin(i*4),8,6,'#342536',2)})}
function bottle(x,y){B(x-29,y-139,58,152,'#568985',4,18);B(x-13,y-192,26,63,teal,4);B(x-18,y-199,36,12,gold,3);B(x-28,y-103,56,68,cream,2);E(x,y-70,19,19,rust,2)}
function baltic(){base(k<3?'sea':k==8?'city':'room');shot(()=>{
if(k==0||k==8){if(k==0)ship(267,662,1.02,.24);else drawShip(c,267,650,0.57,t,{skull:false});if(k==8)B(-80,676,760,400,'#315b70eb');else B(-80,687,760,400,'#0a1b3499')}
if(k==1||k==9){glow(270,473,256,'#ffb73eae');rock(270,474+27*sin(2*t),1.83,t*.4);sparkle(266,460,178);if(k==9)P([154,317,113,206,219,272,270,168,327,272,422,206,383,317],gold,5)}
if(k==2||k==3){desk();bottle(401,672);bottle(323,693);rock(161,625,1.12,.3);if(k==3){E(213,441,91,91,gold,4);E(213,441,76,76,cream,3);G(213,441,1,t,()=>P([0,-72,17,0,0,72,-17,0],rust,3))}}
if(k==4||k==5){desk();E(268,474,197,197,white,5);for(let a=0;a<T;a+=T/28)E(268+173*cos(a),474+173*sin(a),10,10,teal);E(268,474,143,143,null,5,teal);E(268,474,47,47,null,3,teal);txt(268,489,'56',42,teal,'Georgia')}
if(k==6||k==7){desk();G(270,480,1,-.1,()=>{B(-199,-249,398,498,cream,5);for(let j=0;j<16;j++)L([-156,-199+27*j,144-r()*69,-199+27*j],'#69422d',4);B(-162,-200+27*Math.floor(14*p),310,15,'#da403380');if(k==7)ship(0,100,.74,0)})}
},k==5?2:1)}
function beam(y){B(-140,y,845,88,'#454b58',5);for(let j=0;j<14;j++)E(j*54-60,y+44,8,8,'#898581',3);B(-142,y,843,15,'#9d9993',3);B(-142,y+80,843,13,'#929590',3)}
function lunch(){base('city');shot(()=>{
if([0,1,7].includes(k)){beam(567);for(let j=0;j<11;j++){let x=270+(j-5)*(k==0?45:135)+(k==0?0:280*(p-.5)),s=k==0?.31:.92;if(x<-88||x>630)continue;person(x,569,s,j%3?'worker':'boy',3,j%2?1:-1);for(let d of [-1,1])limb(x+d*17*s,560,x+(d*23+sin(t*4+j)*6)*s,563+51*s,'#322c38',15*s);B(x-32*s,503+60*(1-s),68*s,22*s,cream,2,5)}}
else if(k==2){camera(270,469,2.15);flash(2)}
else{beam(700);for(let j=0;j<(k==5||k==6||k==9?3:1);j++){let x=270+(j-1)*(k==5||k==6||k==9?182:0),s=k==5||k==6||k==9?.99:1.62;person(x,701,s,j==0?'worker':'boy',3);camera(x,700-112*s,.79*s)}if(k==6||k==9)flash(2.16)}
},k==4?1.34:1);B(0,0,540,960,'#85603b24')}
function fish(x,y,s,flip){G(x,y,s*flip,.05*sin(t*3),()=>{let h=27*sin(t*5);P([-121,0,-201,-84+h,-189,0,-207,69+h,-110,19],'#364c61',4);P([-84,-23,-16,-105,3,-26],'#43596b',4);D('M-159 -8 Q-44 -90 117 -43Q192 -10 128 27Q14 86 -159 14Z',grad(-53,'#789196',46,'#263b53'),4);D('M-116 18Q32 59 145 12Q80 79 -116 18','#b9c8ba');P([12,16,-57,81+9*sin(t*3),-39,18],'#435064',3);E(99,-16,10,10,ink);E(101,-19,3,3,white);D('M91 13Q111 23 147 10',null,3);for(let j=0;j<5;j++)D('M'+(24+j*9)+' -17q-7 13 -3 30',null,3)},s)}
function shark(){base('sea');shot(()=>{
if(k==0||k==1||k==8){let y=312+305*p;L([271,-280,271,y],ink,9);P([230,y+29,310,y+29,612,934,-50,934],'#aefff927');camera(270,y,.87);glow(270,y+82,101,'#cafaeb70')}
else if(k==5){for(let j=0;j<3;j++){let x=109+j*159,y=490+sin(t*3+j)*38;E(x,y,65,128,night,4);E(x,y+23,52,98,white);E(x,y-93,60,65,night,4);G(x,y-88,1,0,()=>eyes(19,0,7));P([x-14,y-68,x+14,y-68,x,y-48],gold,2)}}
else{if(k==2||k==9)B(-100,-100,800,1300,'#00132895');let a=k==3||k==4;fish(a?168+189*p:k==9?580-840*p:-104+p*768,475+35*sin(t*1.4),a?1.68:k==2?1.3:.97,k==9?-1:1);if(k==7){B(-100,0,740,171,ink);B(-100,801,740,220,ink);for(let d of [-1,1])L([270+d*160,254,270+d*222,254,270+d*222,324],white,4);E(92,287,9,9,rust)}}
},k==4?1.3:1)}

function kitten(){
base(['woods','room','woods','woods','lab','lab','lab','lab','woods','woods'][k])
shot(()=>{switch(k){
case 0:person(148,657,1.52,"boy",1);pet(356,653,1.41,"cat",false,-1);break
case 1:pet(270,665,2.07);sparkle(270,417,180);break
case 2:shadow(142+242*p,710,100);pet(142+242*p,710,1.32,'cat',true);break
case 3:person(170,708,1.52,'boy',3);pet(329,672-75*sm(p),1.02,'cat',false,-1);break
case 4:person(358,740,1.83,'lab',1,-1);desk();pet(146,694,1.2);break
case 5:desk();pet(258,725,2.13);let x=146+218*sm(p);limb(x+50,521,x+172,692,'#825036',24);E(x,453,95,95,'#bbfaff36',14);E(x,453,94,94,null,7,gold);D('M'+(x-66)+' 442 q5 -38 47 -52',null,7,white);break
case 6:B(-100,-100,780,1300,'#10273bd5');dna(270,472,1.22);break
case 7:person(148,681,1.45,'lab',1);desk();pet(340,705,1.37,'cat',false,-1);sparkle(337,460,139);break
case 8:B(-100,-100,800,1200,'#1227388f');L([270,840,270,605,145,460,145,345],cream,9);L([270,605,390,460,390,345],cream,9);for(let a of [145,390]){E(a,346,99,99,'#2b5148',6,cream);pet(a,421,.76,'cat',false,a<200?1:-1)}pet(270,780,1);break
case 9:shadow(270,720,180);pet(260,718,2.17);sparkle(275,428,199)
}},[1.1,1,1.2,1,1,1,1,1,1,1][k])}
const walkLegs=(t)=>({L:[sin(t*9)*.5,-max(0,sin(t*9+1))*.7],R:[-sin(t*9)*.5,-max(0,-sin(t*9+1))*.7]})
function person(x,y,s,kind='boy',pose=0,flip=1){
 let child=kind=='kid',f=sin(t*4+x*.03),big=pose===1,job=kind==='worker',lab=kind=='lab',aw=sm(u*3)
 let arms=pose==3?{L:[.41,-2.5+f*.22],R:[.41,-2.45-f*.22]}:{L:[.26+.19*f,-.22],R:[.48+aw*(big?1.6:.48),.12+f*.32]}
 drawStick(c,{x,y,s:s*270,flip,cols:lab?PAL.green:child?PAL.purple:job?PAL.yellow:kind=='woman'?PAL.red:PAL.blue,hat:job?'bandana':child?'bandana':'none',hatCol:job?'#ed781d':'#fd5084',belt:job,blush:child,lean:.03*f+.065*flip,arms,legs:pose==2?walkLegs(t):undefined,headTilt:.1*sin(t*2.3+x*.05)+(big?-.12:0),bob:f*.01,t,face:{turn:.28,eyes:big?'wide':'normal',mouth:big?'o':u<.75?'grin':'smile',blink:cl((cos(2.5*t+x)-.979)*49),look:[.28+f*.16,.1],browUp:big?1:0}})
}
let cam
function base(bg){
 let push=k%2?p:1-p;cam={x:540+27*sin(.83*t),y:1030+12*cos(t*2),z:1+.12*push,r:.025*sin(t*1.6)}
 applyCam(c,cam,.2);drawSky(c);drawSun(c,725,321,136,t,1);drawCloud(c,122+t*6,270,151,1);drawCloud(c,780-t*4,485,124,2)
 applyCam(c,cam,.56);c.scale(2,2)
 if(bg=='woods'){
 for(let j=0;j<7;j++)E(90*j-19,540+sin(j*7)*54,164,172,j%2?'#67b881':'#8bc553',3)
 B(-180,512,910,611,grad(500,'#c7df56',980,'#388159'));D('M245 512Q59 596 236 657T-125 976L-12 1111H520Q608 811 326 653T291 512','#edc079',3)
 for(let j=0;j<75;j++)E(r()*680-50,530+r()*477,2+r()*12,2,'#5e572338')
 for(let a of [18,493])G(a,568,1,.04*sin(t+a),()=>{P([-39,24,-21,-502,24,-507,42,34],'#aa5935',5);for(let j=0;j<9;j++)E(95*sin(4*j),-402+99*cos(4*j),76,75,j%2?'#349457':'#64b737',3);for(let j=0;j<8;j++)leaf(0,20,.78,1.5*sin(j),j%2?'#318c52':'#88ba39')})
 }else if(bg=='field'){plate('farm',farm)}
 else if(bg=='sea'){drawSea(c,68,t,1300);B(-130,0,840,1260,grad(0,'#08407a17',885,'#021937'));for(let j=0;j<25;j++)E(r()*550,960-(j*47+t*40)%999,5,5,null,1.5,'#b3f3ff99')}
 else if(bg=='city'||bg=='stadium')plate(bg,bg=='city'?city:stadium)
 else {plate(bg,()=>inside(bg));B(-100,-90,750,1150,'#f7ab4530')}
}
function shot(fn,z=1,tilt=0){
 applyCam(c,{...cam,z:cam.z*z*(1+.035*sin(u*6)*Math.exp(-u*4)),r:cam.r+tilt,y:1059},1);c.scale(2,2);seed=236;fn()
}
function frame(ctx,elapsed,time,index,len){
 c=ctx;k=index;t=time;u=elapsed;p=cl(elapsed/len);seed=I*9;c.lineCap=c.lineJoin='round'
 ;[null,kitten,silver,instant,pompeii,raccoon,punch,art,baltic,lunch,shark][I]()
 if(k==1||k==4||k==9){applyCam(c,cam,.93);for(let j=0;j<5;j++){let a=j*T/5+u*.4;star5(c,540+360*cos(a),853+339*sin(a),12+17*abs(sin(t*3+j)),a,'#ffda31')}}
 if([2,6,8].includes(k)&&u<.4){applyCam(c,cam,1);for(let j=0;j<4;j++)puff(c,270+j*171,1040-214*u,78,u*2,cream,8+j,.65*(1-u/.4))}
}
SHOTS.push({start:0,end:3.2,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,0,3.2)}});
SHOTS.push({start:3.2,end:6.8,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,1,3.5999999999999996)}});
SHOTS.push({start:6.8,end:9.44,tr:'cut',draw(ctx,lt,time){frame(ctx,lt,time,2,2.6399999999999997)}});
SHOTS.push({start:9.44,end:13.12,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,3,3.6799999999999997)}});
SHOTS.push({start:13.12,end:16.32,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,4,3.200000000000001)}});
SHOTS.push({start:16.32,end:20.187,tr:'cut',draw(ctx,lt,time){frame(ctx,lt,time,5,3.867000000000001)}});
SHOTS.push({start:20.187,end:24.72,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,6,4.532999999999998)}});
SHOTS.push({start:24.72,end:29.44,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,7,4.720000000000002)}});
SHOTS.push({start:29.44,end:34.64,tr:'cut',draw(ctx,lt,time){frame(ctx,lt,time,8,5.199999999999999)}});
SHOTS.push({start:34.64,end:40,tr:'whip',draw(ctx,lt,time){frame(ctx,lt,time,9,5.359999999999999)}});
})();