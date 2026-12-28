'use strict';
// 미루의 탄막 (3장 히든 보스 시험판). 화면 가운데(AX)가 거울이고, 거울 영혼의 자리는 늘 왼쪽 영혼의 좌우 대칭이다.
// 새 탄막은 tools/fair_mirror.js로 두 영혼이 함께 피할 수 있는지 잰다. b.lit = 어둠 속에서도 보이는 예고
const LMIN=76,AX=320,MBOX={x:170,y:78,w:300,h:170},flip=x=>2*AX-x;
const mStar=(c,r=9)=>b=>{glow(b.x,b.y,r*2,'190,210,255',.4);star(b.x,b.y,r,c);};
const mTear=b=>{g.fillStyle='#e6f6ff';g.beginPath();g.arc(b.x,b.y+2,b.r+4,0,7);g.fill();g.fillStyle='#3f86e0';g.beginPath();g.arc(b.x,b.y+2,b.r+2,0,7);g.fill();g.beginPath();g.moveTo(b.x-b.r,b.y);g.lineTo(b.x,b.y-b.r*2.4);g.lineTo(b.x+b.r,b.y);g.fill();g.fillStyle='#d8efff';g.fillRect(b.x-3,b.y,3,4);};
// 별빛 화살: 줄이 먼저 빛나고 그 줄로 날아간다. ax='y'면 세로, 'x'면 가로
function mArrow(ax,at,warn,v){const V=ax==='y';return{x:V?at:MBOX.x-34,y:V?MBOX.y-34:at,vx:0,vy:0,r:6,lit:1,life:warn+(V?46:68),fn(b){if(b.t===warn){V?b.vy=v:b.vx=v;sfx('whoosh',1.5);}},hit:(b,s)=>b.t<warn?99:Math.hypot(b.x-s.x,b.y-s.y)-6,
 draw(b){if(b.t<warn){g.fillStyle=b.t%8<5?'rgba(255,226,120,.75)':'rgba(255,226,120,.3)';if(V)g.fillRect(at-2,MBOX.y,4,MBOX.h);else g.fillRect(MBOX.x,at-2,MBOX.w,4);}else{g.fillStyle='#fff3c0';if(V)g.fillRect(b.x-3,b.y-26,6,26);else g.fillRect(b.x-26,b.y-3,26,6);}star(b.x,b.y,9,'#ffe27a');}};}
// 물기둥: 반쪽을 네 칸으로 나눈 자리에서 솟는다
function mSpout(X,W,warn,on){const Y=MBOX.y,H=MBOX.h;return{x:X+W/2,y:Y+H/2,vx:0,vy:0,r:0,lit:1,life:warn+on+8,fn(b){if(b.t===warn)sfx('impact',1.6);},hit(b,s){return b.t<warn||b.t>warn+on?99:Math.max(X-s.x,0,s.x-X-W);},
 draw(b){if(b.t<warn){const k=b.t/warn;g.fillStyle=b.t%10<6?'rgba(110,190,255,.34)':'rgba(110,190,255,.16)';g.fillRect(X+1,Y,W-2,H);g.fillStyle='#9fdcff';g.fillRect(X+1,Y+H-6-k*8,W-2,6+k*8);}else{g.globalAlpha=Math.max(0,1-(b.t-warn-on*.6)/(on*.4+8));g.fillStyle='#8fd0ff';g.fillRect(X+1,Y,W-2,H);g.fillStyle='#fff';g.fillRect(X+W/2-4,Y,8,H);g.globalAlpha=1;}}};}
const MPATS={
 // 별빛 화살: 왼쪽 영혼과 거울 영혼을 번갈아 노린다. 가끔 둘을 한꺼번에 꿰는 가로 화살
 m_arrows:{dur:380,tick(t,D){const gap=D.hard?38:36;if(!every(t,gap,6))return;const n=(t-6)/gap|0,w=D.hard?42:40;if(n%4===3){D.add(mArrow('x',clamp(D.s.y,MBOX.y+14,MBOX.y+MBOX.h-14),w+8,8));return;}
  const R=n%2,x=R?D.m.x:D.s.x;D.add(mArrow('y',x,w,7));if(!D.easy){const u=clamp(D.s.x+(D.s.x<AX-75?1:-1)*rand(44,62),MBOX.x+12,AX-12);D.add(mArrow('y',R?u:flip(u),w+6,7));}}},
 // 유성우: 별이 거울을 넘나들며 비스듬히 떨어진다
 m_meteor:{dur:360,tick(t,D){if(every(t,D.hard?24:16,4)){const n=(t/(D.hard?24:16)|0),R=n%2;if(R&&D.easy&&n%4!==1)return;const v=n%3?1:-1;D.add({x:(R?AX:MBOX.x)+rand(10,140)-v*38,y:MBOX.y-46,vx:v*rand(.45,.8),vy:D.hard?rand(1.05,1.35):rand(1.55,1.95),r:6,draw:mStar(R?'#9fc4ff':'#ffe9a0')});}}},
 // 거울 조각: 거울에서 조각이 줄지어 떨어져 나와 왼쪽, 오른쪽으로 번갈아 밀려간다. 빈틈의 높이가 다르다
 m_shards:{dur:400,tick(t,D){if(!every(t,D.hard?52:54,6))return;const n=(t/(D.hard?52:54)|0),dir=n%2?1:-1,B=MBOX;D.gapY=D.gapY==null?D.s.y:clamp(D.gapY+pick([-1,1])*rand(40,72),B.y+32,B.y+B.h-32);if(D.gapY<B.y+34)D.gapY+=50;else if(D.gapY>B.y+B.h-34)D.gapY-=50;const gy=D.gapY;
  for(let y=B.y+8;y<B.y+B.h;y+=17)if(Math.abs(y-gy)>28)D.add({x:AX,y,vx:0,vy:0,r:5,lit:1,rot:rand(0,6),hit:(b,s)=>b.t<30?99:Math.hypot(b.x-s.x,b.y-s.y)-5,fn(b){if(b.t===30)b.vx=dir*1.75;if(Math.abs(b.x-AX)>165)b.dead=true;},draw(b){if(b.t<30&&b.t%6<2)return;g.save();g.translate(b.x+(b.t<30?rand(-1,1):0),b.y);g.rotate(b.rot+b.t*.05);g.fillStyle='#bfe6ff';g.beginPath();g.moveTo(0,-9);g.lineTo(6,2);g.lineTo(-4,8);g.fill();g.fillStyle='#fff';g.fillRect(-1,-5,2,6);g.restore();}});}},
 // 자장가: 졸려서 영혼이 느려진다. 대신 음표도 느리다. 음표는 거울에 닿으면 사라진다
 m_lull:{dur:400,mv:.72,tick(t,D){if(every(t,D.hard?26:20,4)){const n=(t/(D.hard?26:20)|0),R=n%2;if(R&&D.easy&&n%4!==1)return;const y0=clamp((n%3?rand(MBOX.y+10,MBOX.y+MBOX.h-10):D.s.y),MBOX.y+20,MBOX.y+MBOX.h-20),d=R?-1:1,p=rand(0,6);D.add({x:R?MBOX.x+MBOX.w+18:MBOX.x-18,y:y0,vx:d*(D.hard?1.05:1.25),vy:0,r:6,fn(b){b.y=y0+Math.sin(b.t/20+p)*15;if((AX-b.x)*d<2)b.dead=true;},draw(b){g.fillStyle='#c79bff';g.beginPath();g.ellipse(b.x-2,b.y+3,7,5,-.4,0,7);g.fill();g.fillRect(b.x+3,b.y-14,3,17);g.fillRect(b.x+3,b.y-14,9,4);}});}}},
 // 물기둥: 왼쪽과 오른쪽에 나뉘어 솟는다. 둘을 겹쳐 봐야 안전한 칸이 보인다
 m_pillars:{dur:400,tick(t,D){const T=D.hard?100:94;if(!every(t,T,6))return;const W=MBOX.w/8,cur=clamp((D.s.x-MBOX.x)/W|0,0,3),ok=[0,1,2,3].filter(c=>c!==cur&&Math.abs(c-cur)<=2),safe=pick(ok),bad=[0,1,2,3].filter(c=>c!==safe).sort(()=>Math.random()-.5),k=D.easy?3:1+(Math.random()*2|0);
  bad.forEach((c,i)=>D.add(mSpout(i<k?MBOX.x+c*W:flip(MBOX.x+(c+1)*W),W,D.hard?86:80,12)));}},
 // 눈물비: 두 쪽에 나눠 내린다. 겹쳐 보면 비가 안 오는 길이 천천히 움직인다
 m_rain:{dur:400,tick(t,D){if(D.p0==null)D.p0=rand(0,6);if(every(t,D.hard?13:9,2)){const u=75+42*Math.sin(t/62+D.p0);let x=0,n=0;do x=rand(6,144);while(Math.abs(x-u)<29&&++n<30);if(n>=30)return;const R=Math.random()<.5;if(R&&D.easy&&Math.random()<.5)return;D.add({x:R?flip(MBOX.x+x):MBOX.x+x,y:MBOX.y-44,vx:0,vy:D.hard?1.25:2,r:5,draw:mTear});}}},
};
