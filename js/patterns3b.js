'use strict';
// ───── 3장 탄막 2 ───── 상자 크기(box), 영혼 모드(mode), 멈춤/움직임 규칙을 쓰는 공격
// uni: 혼자만 쓴다. mode: shoot=빛 쏘기(soft 탄은 깨진다), umb=우산으로 막기(umb 탄). org: 가만히 있으면 맞는다. rain: 닿으면 낫는다
const NAME3={duo_cross:'십자 베기',duo_ring:'물결 고리',duo_tag:'술래잡기',duo_words:'무서운 말',duo_hall:'좁은 골목',duo_seek:'숨바꼭질',duo_spin:'강강술래',h_slash:'물 베기',h_dash:'물살 돌진',h_cage:'작은 방',d_roll:'솥뚜껑 굴리기',jj_rays:'부채 햇살',jj_flares:'불꽃 던지기',jj_clear:'맑음',jj_smile:'통통 해',jj_noon:'한낮',jj_shade:'땡볕',jj_freeze:'얼음 땡',jj_umb:'쨍쨍 우산',jj_umb2:'변덕 햇살',jj_wheel:'해바라기',jj_last:'천 년의 맑음'};
// 우산으로 막는 탄: side 0위 1오른쪽 2아래 3왼쪽. flip이면 가까이 와서 반대쪽으로 돌아간다
function umbB(D,side,v,pic,flip){const B=D.box,cx=B.x+B.w/2,cy=B.y+B.h/2,a0=[-1.571,0,1.571,3.142][side],R=150;const at=b=>{const q=R-b.t*v;let a=a0;if(flip){const k=clamp((92-q)/34,0,1);a+=Math.PI*k;}b.x=cx+Math.cos(a)*q;b.y=cy+Math.sin(a)*q;b.q=q;b.a=a;};D.add({x:cx+Math.cos(a0)*R,y:cy+Math.sin(a0)*R,vx:0,vy:0,r:7,umb:1,life:R/v+6,draw(b){if(b.t<16&&b.t%6<4)bang({x:b.x,y:Math.max(b.y,B.y+26)});pic(b);},fn:at});}
const rainB=b=>{g.fillStyle='#9fe8ff';g.fillRect(b.x-1.5,b.y-9,3,14);g.fillStyle='#e8fbff';g.fillRect(b.x-1,b.y-2,2,7);};
// 화면을 가로지르는 색 막대. 파랑은 멈추면, 주황은 움직이면 안 맞는다
function sweep(D,org,L,sp=3.4){const B=D.box,c=org?'255,150,50':'70,190,255';D.add({x:L?B.x-12:B.x+B.w+12,y:B.y+B.h/2,vx:0,vy:0,r:0,life:34+(B.w+40)/sp,[org?'org':'blue']:1,fn(b){if(b.t===34){b.vx=(L?1:-1)*sp;sfx('whoosh',org?.8:1.4);}},draw(b){g.fillStyle=b.t<34&&b.t%10<5?`rgba(${c},.3)`:`rgba(${c},.8)`;g.fillRect(b.x-9,B.y,18,B.h);g.fillStyle='#fff';g.fillRect(b.x-2,B.y,4,B.h);if(b.t<34)text(org?'땡!':'얼음!',b.x+(L?34:-34),B.y+8,{align:'center',color:org?'#ffb060':'#9fe4ff'});},hit:(b,s)=>(org?!s.moving:s.moving)&&b.t>=34?Math.max(0,Math.abs(s.x-b.x)-6):99});}
const wordB=c=>b=>{g.fillStyle='#16244e';g.fillRect(b.x-13,b.y-13,26,26);g.strokeStyle='#6f8fd8';g.lineWidth=2;g.strokeRect(b.x-13,b.y-13,26,26);text(c,b.x,b.y-11,{align:'center',color:'#cfe0ff',shadow:0});};
Object.assign(PATTERNS,{
 // 참은눈물: 좁은 틈으로 뚝뚝
 tear_hall:{uni:1,box:[74,170],dur:350,tick(t,D){const B=D.box;if(every(t,34,4)){const L=D.side=!D.side;D.add({x:L?B.x+15:B.x+B.w-15,y:B.y-76,vx:0,vy:2.6,r:14,draw(b){g.save();g.translate(b.x,b.y);g.scale(2,2);tearB({x:0,y:0,r:7});g.restore();}});}}},
 // 글썽이: 눈싸움. 큰 눈이 뜨이면 멈춘다
 stare:{uni:1,dur:390,tick(t,D){const B=D.box;if(every(t,104,10))D.add({x:B.x+B.w/2,y:B.y+B.h/2,vx:0,vy:0,r:0,life:88,blue:1,draw(b){const o=b.t<40?0:b.t<46?(b.t-40)/6:b.t<76?1:Math.max(0,(88-b.t)/12);g.save();g.beginPath();g.rect(B.x,B.y,B.w,B.h);g.clip();g.translate(b.x,b.y);g.fillStyle=o?`rgba(70,190,255,${.3*o})`:'rgba(70,190,255,.08)';g.fillRect(-90,-90,180,180);g.fillStyle='rgba(230,246,255,.85)';g.beginPath();g.ellipse(0,0,58,3+30*o,0,0,7);g.fill();if(o>.3){g.fillStyle='rgba(38,64,140,.9)';g.beginPath();g.arc(0,0,17,0,7);g.fill();}g.restore();if(b.t<46)text(b.t<22?'눈을 뜬다...':'멈춰!',b.x,B.y+10,{align:'center',color:'#9fe4ff'});},fn(b){if(b.t===44)sfx('power',1.4);},hit:(b,s)=>b.t<48||b.t>74?99:s.moving?0:99});
  if(every(t,26,4)&&(t-10)%104>76||every(t,104,14))D.add({x:rand(B.x+12,B.x+B.w-12),y:B.y-66,vx:0,vy:2.3,r:7,draw:tearB});}},
 // 되비침이: 내가 지나온 길을 그대로 따라온다
 copycat:{uni:1,dur:400,tick(t,D){const T=D.tr=D.tr||[];T[t]=[D.s.x,D.s.y];if(t===66||D.hard&&t===150){const lag=62;D.add({x:T[t-lag][0],y:T[t-lag][1],vx:0,vy:0,r:9,life:330-t+40,q:t-lag,fn(b){const p=T[Math.min(T.length-1,b.q+b.t)];if(p){b.x=p[0];b.y=p[1];}},draw(b){if(b.t<26&&b.t%6<3)return;glow(b.x,b.y,24,'130,220,255',.5);actor('axo',0,(b.t/5|0)%4,b.x-16,b.y-16,2);}});sfx('spirit',1.4);}
  const B=D.box;if(every(t,46,20)){const L=Math.random()<.5;D.add({x:L?B.x-24:B.x+B.w+24,y:rand(B.y+12,B.y+B.h-12),vx:(L?1:-1)*1.7,vy:0,r:6,draw:dot('#3f86e0','#d8efff')});}}},
 // 젖은등: 빛을 쏴서 물방울을 터뜨린다
 lampshot:{uni:1,mode:'shoot',dur:400,tick(t,D){const B=D.box;if(every(t,58,4)){const n=5,gap=D.g=clamp((D.g??2)+pick([-1,1]),0,4);for(let i=0;i<n;i++)if(i!==gap)D.add({x:B.x+17+i*34,y:B.y-58-Math.abs(i-gap)*4,vx:0,vy:1.5,r:10,soft:1,draw(b){glow(b.x,b.y,24,'130,210,255',.4);actor('wetlamp',0,(b.t/6|0)%4,b.x-14,b.y-14,1.8);}});}}},
 // 소라숨이: 소용돌이가 안으로 감긴다
 whirl:{uni:1,dur:410,tick(t,D){const B=D.box,cx=B.x+85,cy=B.y+85;if(every(t,15,4)){const q=t*.021;for(let k=0;k<2;k++){const a=q+k*3.142;D.add({x:cx+Math.cos(a)*128,y:cy+Math.sin(a)*128,vx:0,vy:0,r:6,life:118,draw:dot('#b77be0','#f2deff'),fn(b){const R=128-b.t*1.05,w=a+b.t*.02;b.x=cx+Math.cos(w)*R;b.y=cy+Math.sin(w)*R;}});}}}},
 // ── 비친 하루와 도리 ──
 // 무서운 말이 벽처럼 내려온다. 빛으로 깨거나 틈으로 지나간다
 duo_words:{uni:1,mode:'shoot',dur:440,tick(t,D){const B=D.box,W=['혼자서는','아무것도','못하잖아','또잠들지','안올거야'];if(every(t,D.hard?58:66,4)){const w=[...W[D.n=(D.n||0)%5]];D.n++;const gap=D.g=clamp((D.g??2)+pick([-1,1]),0,4);let j=0;for(let i=0;i<5;i++)if(i!==gap)D.add({x:B.x+17+i*34,y:B.y-62,vx:0,vy:D.hard?1.6:1.4,r:11,soft:1,draw:wordB(w[j++])});}}},
 // 좁은 골목: 양쪽 벽에서 번갈아 막는다
 duo_hall:{uni:1,box:[84,170],dur:420,tick(t,D){const B=D.box;if(every(t,D.hard?25:29,4)){if(Math.random()<.75||D.k>1){D.side=!D.side;D.k=0;}else D.k=(D.k||0)+1;const L=D.side;D.add({x:L?B.x+20:B.x+B.w-20,y:B.y-76,vx:0,vy:2.7,r:0,L,draw(b){actor(L?'mharu':'mdori',L?3:2,(b.t/5|0)%4,b.x-16,b.y-18,2.1);g.fillStyle='#bfe2ff';g.fillRect(L?B.x:b.x-4,b.y+8,B.w/2-16,5);},hit:(b,s)=>Math.hypot(Math.max(0,L?s.x-(B.x+B.w/2-18):B.x+B.w/2+18-s.x),Math.max(0,Math.abs(s.y-b.y)-12))});}}},
 // 숨바꼭질 (재도전 전용): 네 칸 중 둘이 숨은 칸이 먼저 보이고, 빈 칸 하나만 안전하다
 duo_seek:{uni:1,dur:440,tick(t,D){const B=D.box,W=66;if(every(t,D.hard?74:80,4)){const o=D.q??pick([0,1,2,3]),s=D.q=pick([o^1,o^2]);for(let i=0;i<4;i++){const X=B.x+(i%2)*85,Y=B.y+(i>>1)*85;if(i===s)continue;const im=pick(['mharu','mdori']);D.add(slam(X+1,Y+1,83,83,W,9,(b,x,y)=>{if(b.t>10)actor(im,0,(b.t/6|0)%4,X+24,Y+22,2.4);if(b.t>W-24&&b.t%8<5)bang({x:X+42,y:Y+22});}));}}}},
 // 강강술래 (재도전 전용): 둘이 상자 둘레를 돌며 번갈아 던진다
 duo_spin:{uni:1,dur:440,tick(t,D){const B=D.box,cx=B.x+85,cy=B.y+85;if(t===4)for(const k of[0,1])D.add({x:cx,y:cy-128,vx:0,vy:0,r:0,life:370,hit:()=>99,k,fn(b){const a=b.t*.017+k*3.142;b.x=cx+Math.cos(a)*124;b.y=cy+Math.sin(a)*124;D['p'+k]=b;if(b.t>30&&(b.t+k*20)%40===0){const q=Math.atan2(D.s.y-b.y,D.s.x-b.x);for(const o of D.hard?[-.42,0,.42]:[-.3,.3])D.add({x:b.x,y:b.y,vx:Math.cos(q+o)*2.1,vy:Math.sin(q+o)*2.1,r:6,draw:starB(k?'#b79bff':'#8fb0ff')});}},draw(b){actor(k?'mdori':'mharu',b.x<cx?3:2,(b.t/5|0)%4,b.x-20,b.y-22,2.5);}});}},
 // 하루만 남았을 때: 점점 좁아지는 방
 h_cage:{uni:1,box:[110,110],dur:420,tick(t,D){const B=D.box;if(every(t,D.hard?58:64,4)){const v=D.v=!D.v,at=v?clamp(D.s.x,B.x+14,B.x+B.w-14):clamp(D.s.y,B.y+14,B.y+B.h-14);dash(D,'mharu',v,at,pick([-1,1]),42,5);const o=at+(at>(v?B.x+55:B.y+55)?-56:56);dash(D,'mharu',v,o,pick([-1,1]),42,5);}}},
 // 도리만 남았을 때: 세 줄 중 두 줄로 솥뚜껑이 굴러온다
 d_roll:{uni:1,box:[170,102],dur:420,tick(t,D){const B=D.box;if(every(t,D.hard?52:58,4)){const f=D.f=clamp((D.f??1)+pick((D.f??1)===0?[1]:D.f===2?[-1]:[-1,1]),0,2),L=Math.random()<.5;for(let i=0;i<3;i++)if(i!==f)D.add({x:L?B.x-26:B.x+B.w+26,y:B.y+17+i*34,vx:0,vy:0,r:13,life:130,warn:34,draw:lidB(1.8),fn(b){if(b.t===34)b.vx=(L?1:-1)*3.4;}});sfx('move',.8);}}},
 // ── 쨍쨍이 ──
 jj_freeze:{uni:1,dur:440,tick(t,D){if(every(t,D.hard?66:74,4)){D.o=D.o===undefined?0:Math.random()<.6?!D.o:D.o;sweep(D,D.o,Math.random()<.5,3.6);}}},
 jj_umb:{uni:1,mode:'umb',box:[120,120],dur:430,tick(t,D){if(every(t,34,20)){D.sd=((D.sd??0)+pick([0,1,2,3]))%4;umbB(D,D.sd,1.9,sunB(7));}}},
 jj_umb2:{uni:1,mode:'umb',box:[120,120],dur:470,tick(t,D){if(every(t,33,20)){D.sd=((D.sd??0)+pick([0,1,2,3]))%4;const f=Math.random()<.4;umbB(D,D.sd,1.9,f?b=>{glow(b.x,b.y,22,'200,120,255',.8);sunB(7)(b);}:sunB(7),f);}}},
 // 해바라기 (재도전 전용): 가운데서 도는 햇살을 따라 빙글빙글
 jj_wheel:{uni:1,dur:440,tick(t,D){const B=D.box,cx=B.x+85,cy=B.y+85;if(t===4){const A=b=>{const q=Math.max(0,b.t-64),T=150;let a=0,k=Math.floor(q/T),r=q%T;const f=n=>Math.max(0,n-24)*.0165;a=(k%2?f(T):0)+(k%2?-1:1)*f(r);return a+(b.a0||0);};D.add({x:cx,y:cy,vx:0,vy:0,r:0,life:370,a0:rand(0,2),draw(b){g.save();g.beginPath();g.rect(B.x,B.y,B.w,B.h);g.clip();g.translate(cx,cy);for(let i=0;i<3;i++){g.save();g.rotate(A(b)+i*2.0944);g.fillStyle=b.t<64?(b.t%10<6?'rgba(255,200,80,.4)':'rgba(255,200,80,.18)'):'#ffb83c';g.fillRect(0,-7,140,14);if(b.t>=64){g.fillStyle='#fff3c0';g.fillRect(0,-3,140,6);}g.restore();}g.restore();sunB(15)({x:cx,y:cy,t:b.t});},hit(b,s){const X=s.x-cx,Y=s.y-cy;if(b.t<64)return 99;let m=Math.hypot(X,Y)-16;for(let i=0;i<3;i++){const a=A(b)+i*2.0944,u=X*Math.cos(a)+Y*Math.sin(a),v=Y*Math.cos(a)-X*Math.sin(a);if(u>0)m=Math.min(m,Math.abs(v)-6);}return Math.max(0,m);}});}}},
 // 마지막: 천 년의 맑음. 햇살 → 우산 → 얼음 땡 → 비
 jj_last:{uni:1,dur:1290,tick(t,D){const B=D.box;
  if(t<330){if(every(t,66,4)){const k=t/66|0;D.add(beam(D.s.x,D.s.y,[0,1.571,.785,-.785][k%4],11,46,10));}if(every(t,44,30))D.add({x:rand(B.x+10,B.x+B.w-10),y:B.y-50,vx:0,vy:1.9,r:7,draw:sunB(6)});}
  if(t===400){D.mode='umb';sfx('power');G.flash=.4;}if(t>=430&&t<730&&every(t,31,430)){D.sd=((D.sd??0)+pick([0,1,2,3]))%4;umbB(D,D.sd,1.95,sunB(7));}
  if(t===830){D.mode=null;sfx('power');}if(t>=850&&t<1030&&every(t,68,850))sweep(D,D.o=!D.o,Math.random()<.5,3.6);
  if(t===1110){G.flash=.5;sfx('secret');}if(t>1110&&every(t,5))D.add({x:rand(B.x+6,B.x+B.w-6),y:B.y-20,vx:0,vy:2.6,r:0,rain:1,life:80,hit:()=>99,draw:rainB});}},
});
