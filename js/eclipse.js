'use strict';
// ───── 개기월식 ───── 달빛 난무의 최종 각성. 하루가 노란 보름달 앞까지 뛰어오르면, 히든보스 다섯이 달만 한 크기로 차례로 나타나 함께 달을 벤다. 마지막에 화면이 통째로 깨진다
// 순서: 달이 뜬다 → 물 위를 달려 스쳐 벤다 → 달까지 뛰어오른다 → 벨 때마다 달이 가려진다(ECT.c) → 빛이 칼에 모인다 → 정적 → 선 하나 → 화면이 깨진다
const ECT={run:48,pass:64,leap:88,top:124,c:[162,210,258,306,354],gather:374,hush:420,line:512,cut:536,end:616},ECM={x:320,y:158,r:112},ECW=318;
const ECG='255,206,84',ECH='255,240,180'; // 노란 달빛, 밝은 달빛
// 달을 벨 때마다 하루가 옮겨 가는 자리와 칼자국 각도
const ECP=[[104,300],[540,170],[100,176],[540,306],[100,300],[320,226]],ECC=[-.5,.42,-1.05,1.0,.02];
// 히든보스마다 색, 기술 이름, 크기. 그림이 아직 없는 보스(5장)는 그림자와 ???로 나온다. 색은 전설 장면(js/world.js)도 쓴다
const ECB=[['255,206,96','지푸라기 발톱',6],['255,120,214','당첨 룰렛',5.4],['130,220,255','거울 베기',1],['226,240,255','한겨울의 숨',4.2],['168,96,255','어둠의 문',1]],ECIN=32; // 베기 몇 칸 전에 나타나는지
const ecIn=(t,a,b)=>clamp((t-a)/(b-a),0,1);
async function eclShow(m,t){const E=B.ecl={t:0,m,tg:t,bits:[],shake:0,fl:0,vol:null};if(BGM.cur)E.vol=BGM.cur.volume;while(B&&B.ecl===E&&E.t<ECT.cut+16)await wait(1);G.S.flags.eclSeen=1;}
function ecBits(E,n,o){for(let i=0;i<n;i++){const a=rand(0,6.3),v=rand(o.v0||2,o.v||9);E.bits.push({x:o.x??ECM.x,y:o.y??ECW-70,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),g:o.g??.12,t:0,l:rand(24,o.l||56),r:rand(2,o.r||6),c:pick(o.c),k:o.k});}}
function eclTick(E){const t=++E.t,T=ECT;
 if(t>30&&t<T.hush-4&&G.S.flags.eclSeen&&(hit.ok||hit.no)){hit.ok=hit.no=false;E.bits=[];E.t=T.hush-4;return;}
 if(t===2){sfx('spirit',.6);sfx('whoosh',.5);}
 if(t===T.run){sfx('whoosh',1.5);ecBits(E,16,{x:110,y:ECW,c:['#fff4c8','#ffce54'],v:6,up:3,g:.25});}
 if(t>T.run&&t<T.pass&&t%2)ecBits(E,4,{x:96+444*ecIn(t,T.run,T.pass),y:ECW+2,c:['#fff4c8','#c9a24a'],v:4,up:3,g:.25,r:4,l:34});
 if(t===T.pass-6){E.shake=16;E.fl=.8;sfx('slash',1.2);sfx('impact',1.2);ecBits(E,40,{c:['#ffce54','#fff4c8','#fff'],v:12});}
 if(t===T.leap){E.shake=14;sfx('impact',.7);sfx('whoosh',.8);ecBits(E,50,{x:540,y:ECW,c:['#fff4c8','#ffce54','#c9a24a'],v:8,up:7,g:.3,l:60});}
 if(t===T.top-8)sfx('spirit',1.2);
 const w=T.c.indexOf(t+ECIN),v=T.c.indexOf(t+12);if(w>=0)sfx(['whoosh','coin','spirit','magic','spirit'][w],[.45,.6,1.3,1.1,.4][w]);if(v>=0){E.shake=9;sfx('hit',.5);}if(t>T.c[1]-ECIN&&t<T.c[1]-12&&t%4===0)sfx('move',1.1+(t%24)*.03);
if(t===T.c[0]+5){E.shake=18;sfx('slash',.7);sfx('impact',1);}
 const i=T.c.indexOf(t);if(i>=0){sfx(['slash','secret','slash','slash','whoosh'][i],[.5,1.2,1.6,2,.4][i]);
  if(i===0)ecBits(E,60,{x:320,y:222,c:['#ffce60','#e09a30','#fff0b8'],k:'straw',v:15,l:60});if(i===1)ecBits(E,56,{x:320,y:200,c:['#ff78d6','#7dd3ff','#ffe27a','#7fe08a'],k:'cap',v:15,up:4,g:.35,r:15,l:64});if(i===2)ecBits(E,64,{x:320,y:222,c:['#dff6ff','#82dcff','#fff','#ffe89a'],k:'glass',v:14,r:17,g:.2,l:62});if(i===3)ecBits(E,70,{x:320,y:200,c:['#fff','#d4ecff','#9fd0ff'],k:'flake',v:13,r:13,g:.05,l:64});if(i===4)ecBits(E,60,{x:320,y:222,c:['#a860ff','#4a1a90','#e6ccff'],v:12,g:-.08});
  E.shake=16+i*3;E.fl=.55+i*.09;sfx('slash',.9+i*.18);sfx('impact',1.2-i*.1);if(i===4)sfx('power',.8);const a=ECC[i];for(let q=-4;q<=4;q++)ecBits(E,7,{x:320+Math.cos(a)*q*52,y:222+Math.sin(a)*q*52,c:['#fff','#ffe89a','#ffce54','#e09a30'],v:7,g:.1,r:7,l:52,k:q%2?'glass':''});}
 if(t===T.gather){sfx('power',.7);sfx('spirit',1);}if(t===T.hush-6){E.fl=.7;sfx('impact',.45);}
 if(t===T.hush&&BGM.cur&&E.vol!=null)BGM.cur.volume=E.vol*.06;
 for(let q=0;q<4;q++)if(t===T.hush+16+q*13)sfx('move',.5);
 if(t===T.line-16)sfx('ok',1.9);if(t===T.line)sfx('whoosh',2);
 for(const b of E.bits){b.t++;b.x+=b.vx;b.y+=b.vy;b.vx*=.96;b.vy=b.vy*.96+b.g;}E.bits=E.bits.filter(b=>b.t<b.l);E.shake*=.86;E.fl*=.86;
 if(t===T.cut){g.setTransform(1,0,0,1,0,0);eclScene(E);const c=E.snap=document.createElement('canvas');c.width=640;c.height=480;c.getContext('2d').drawImage(cv,0,0,640,480,0,0,640,480);E.sh=ecShards();
  if(BGM.cur&&E.vol!=null)BGM.cur.volume=E.vol;G.shake=30;G.flash=1;sfx('slash',.5);sfx('impact',.55);sfx('impact',.8);sfx('power',.7);}
 if(t===T.cut+12){sfx('impact',1.3);sfx('hit',.6);G.shake=18;}
 if(t>=T.end)B.ecl=null;}
// 깨진 유리 조각: 칼자국 가운데에서 퍼지는 부채꼴
function ecShards(){const X=330,Y=226,N=15,R=[0,70,165,300,640],L=[],an=[...Array(N)].map((_,i)=>i/N*6.283+rand(-.13,.13)),pt=R.map((r,j)=>an.map(a=>{const q=r*rand(.88,1.12);return[X+Math.cos(a)*q,Y+Math.sin(a)*q];}));
 for(let j=0;j<4;j++)for(let i=0;i<N;i++){const n=(i+1)%N,p=j?[pt[j][i],pt[j][n],pt[j+1][n],pt[j+1][i]]:[[X,Y],pt[1][n],pt[1][i]],cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length,a=Math.atan2(cy-Y,cx-X),v=rand(3,7)-j*.5;L.push({p,cx,cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,w:rand(-.05,.05),d:j*2+rand(0,5),z:rand(.004,.014)});}return L;}
const ECA=-.42; // 마지막 칼자국의 각도
function eclDraw(){const E=B.ecl,T=ECT;if(E.t<T.cut||!E.snap)return eclScene(E);
 const k=E.t-T.cut,s=mEase(clamp(k/12,0,1)),dx=Math.cos(ECA)*s*26,dy=Math.sin(ECA)*s*26,nx=-Math.sin(ECA),ny=Math.cos(ECA);
 for(const q of E.sh){const u=Math.max(0,k-12-q.d),sd=(q.cx-330)*nx+(q.cy-226)*ny>0?1:-1,x=q.cx+dx*sd+nx*sd*s*5+q.vx*u,y=q.cy+dy*sd+ny*sd*s*5+q.vy*u+.16*u*u;if(y>760||x<-300||x>940)continue;
  g.save();g.globalAlpha=clamp(1-(u-34)/26,0,1);g.translate(x,y);g.rotate(q.w*u);g.scale(1+q.z*u,(1+q.z*u)*Math.cos(Math.min(1.2,q.w*u*.6)));g.translate(-q.cx,-q.cy);g.beginPath();q.p.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.save();g.clip();g.drawImage(E.snap,0,0);g.restore();
  if(k>5){g.strokeStyle='rgba(255,240,190,.85)';g.lineWidth=1.5;g.stroke();}g.restore();}
 const f=1-clamp(k/22,0,1);if(f>0){g.save();g.translate(330,226);g.rotate(ECA);for(const[w,c,al]of[[70,'255,196,50',.45],[30,'255,226,120',.85],[9,'255,255,255',1]]){g.fillStyle=`rgba(${c},${al*f})`;g.beginPath();g.moveTo(-560,0);g.quadraticCurveTo(0,-w*f,560,0);g.quadraticCurveTo(0,w*f,-560,0);g.fill();}g.restore();}}
const ecFoe=(E,by,o={})=>{const f=E.tg,q=f.e.sheet;g.save();if(o.flt)g.filter=o.flt;if(q){const s=Math.min(q[3],168/q[1]);drawSheet(f.e,ECM.x+(o.dx||0),by,s,0);}else g.drawImage(IMG[f.e.img],0,0,16,16,ECM.x-52+(o.dx||0),by-104,104,104);g.restore();};
// ── 공격 모션 ── 그림 한 장을 팔, 레버, 지팡이로 나눠 따로 움직인다. up 들어 올림, sw 내리침, s2 반대쪽 팔
const ecMix=(a,b,k)=>a+(b-a)*k;
function ecPose(i,u){const up=mEase(ecIn(u,-14,-5)),sw=mEase(ecIn(u,-3,2)),s2=mEase(ecIn(u,4,8)),P={x:0,y:0,r:0,sx:1,sy:1,up,sw,s2};
 if(i===0){P.r=-.2*up+.44*sw-.42*s2;P.x=-26*up+60*sw-66*s2;P.y=24*sw;}
 if(i===1){const sq=mEase(ecIn(u,-15,-10)),j=ecIn(u,-10,0),fly=u<0?Math.sin(Math.min(1,j*1.05)*3.14*.62)*(j>0?1:0):0,land=u>=0?1-ecIn(u,0,9):0;P.y=-150*fly*(u<0?1:0)+6*land;P.sy=1-.2*sq*(j>0?0:1)+.14*fly-.32*land;P.sx=1+.14*sq*(j>0?0:1)-.08*fly+.26*land;P.r=u<-10&&u>-22?Math.sin(u*2.6)*.05:-.12*fly;}
 if(i===3){P.y=-26*up+44*sw;P.r=-.05*up+.1*sw;P.sy=1+.05*up-.1*sw*(1-ecIn(u,3,12));}
 return P;}
const ecClaw=(q,d)=>{for(let k=0;k<4;k++){const y=-6+k*4;q.fillStyle='#120a02';q.beginPath();q.moveTo(d*14,y-2.6);q.quadraticCurveTo(d*28,y-3,d*34,y+7);q.quadraticCurveTo(d*24,y+3,d*14,y+2.6);q.fill();q.fillStyle=k%2?'#ffd866':'#fff0a8';q.beginPath();q.moveTo(d*14,y-1.6);q.quadraticCurveTo(d*27,y-2,d*32,y+5);q.quadraticCurveTo(d*24,y+1.6,d*14,y+1.6);q.fill();}};
const ecParts={
 // 허수: 짚 손톱이 길게 자라, 오른팔로 한 번 왼팔로 또 한 번 할퀸다
 0(q,im,fx,w,h,u,P){const A=[[1,38,P.up*-1.75+P.sw*2.75],[-1,18,P.up*-.35+P.sw*1.95-P.s2*3.1]],g0=ecIn(u,-12,-6);for(const[d,px,r]of A){q.save();q.translate(px,28);q.rotate(d*r);if(g0>0){q.save();q.scale(g0,g0);ecClaw(q,d);q.restore();}d>0?q.drawImage(im,fx+38,23,18,12,0,-5,18,12):q.drawImage(im,fx,23,18,12,-18,-5,18,12);q.restore();}
  q.drawImage(im,fx,0,w,23,0,0,w,23);q.drawImage(im,fx+17,23,22,h-23,17,23,22,h-23);},
 // 꽝이: 레버를 덜컥 당기고, 펄쩍 뛰어 쾅 내려앉으며 입을 벌린다
 1(q,im,fx,w,h,u,P){q.drawImage(im,fx,0,45,h,0,0,45,h);q.save();q.translate(45,41+7*mEase(ecIn(u,-22,-16))*(1-ecIn(u,-12,-8)));q.rotate(.9*mEase(ecIn(u,-22,-16))*(1-ecIn(u,-12,-8)));q.drawImage(im,fx+45,35,7,12,0,-6,7,12);q.restore();
  const m=ecIn(u,-9,-3)*(1-ecIn(u,8,13));if(m>0){q.fillStyle='#120308';q.fillRect(13,50-m*3,25,8+m*7);q.fillStyle='#fff';for(let k=0;k<6;k++){q.fillRect(14+k*4,50-m*3,3,3);q.fillRect(14+k*4,55+m*4,3,3);}q.fillStyle='#c02848';q.fillRect(18,53+m*1.5,15,m*2.5);}},
 // 여왕: 지팡이를 높이 들었다가 바닥을 내리찍는다
 3(q,im,fx,w,h,u,P){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,fx,0,w,h,0,0,w,h);x.clearRect(49,16,15,17);x.fillStyle='#afc4ea';x.fillRect(53,33,3,40);x.fillStyle='#4a6ab8';x.fillRect(48,48,4,4);q.drawImage(c,0,0);
  q.save();q.translate(54,53-P.up*22+P.sw*34);q.rotate(P.up*.32-P.sw*.4);q.fillStyle='#141020';q.fillRect(-2.5,-22,5,46);q.fillStyle='#bfeeff';q.fillRect(-1.5,-22,3,45);if(P.up>.1&&u<4){q.fillStyle=`rgba(200,240,255,${.5*P.up})`;q.beginPath();q.arc(0,-28,11+Math.sin(G.t)*1.5,0,7);q.fill();}q.drawImage(im,fx+47,16,14,18,-7,-38,14,18);q.fillStyle='#ffe4d8';q.fillRect(-4,-3,6,6);q.restore();}};
// 달 앞에 선 거대한 히든보스. u는 베는 순간까지 남은 칸(음수): 달을 등진 그림자로 솟고 → 눈을 뜨듯 밝아지고 → 함께 벤 뒤 금빛으로 흩어진다
let ecTmp=null;
function ecGiant(i,u){const e=ENEMIES[HIDDEN[i]],c=ECB[i][0],has=!!(e&&IMG[e.img]),rise=1-mEase(ecIn(u,-ECIN,-ECIN+13)),lit=has?ecIn(u,-13,-9):0,out=ecIn(u,9,17),hit=u<-2?ecIn(u,-14,-5)*-.08:-.08+.34*mEase(ecIn(u,-2,2))-.2*ecIn(u,4,12),z=1+hit,X=320,Y=462+rise*330;if(out>=1)return;
 glow(X,250,300,c,.55*lit*(1-out));const cv2=ecTmp||(ecTmp=document.createElement('canvas'));cv2.width=640;cv2.height=480;const q=cv2.getContext('2d');q.imageSmoothingEnabled=false;const s=ECB[i][2];
 if(has&&i===2){const im=IMG.miru_face,oval=(w,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(320,306,126+w,158+w,0,0,7);q.fill();};oval(20,'#2a4a78');oval(15,'#8fc4ea');oval(7,'#4a78aa');for(let k=0;k<20;k++){const a=k*.31416;q.fillStyle=k%5?'#d8f0ff':'#ffe27a';q.beginPath();q.arc(320+Math.cos(a)*138,306+Math.sin(a)*170,k%5?4:8,0,7);q.fill();}oval(0,'#10244e');q.save();q.clip();q.drawImage(im,320-162,150,324,324);q.fillStyle='rgba(255,255,255,.16)';const gx=60+(G.t*9)%520;for(const[o,w]of[[0,40],[56,14]]){q.beginPath();q.moveTo(gx+o,480);q.lineTo(gx+o+w,480);q.lineTo(gx+o+w+120,120);q.lineTo(gx+o+120,120);q.fill();}q.restore();}
 else if(has){const im=IMG[e.img],[w,h]=e.sheet,fr=u>-15?0:(G.t/8|0)%e.sheet[2],P=ecPose(i,u);q.save();q.translate(320+P.x,470+P.y);q.rotate(P.r);q.scale(s*P.sx,s*P.sy);q.translate(-w/2,-h);ecParts[i](q,im,fr*w,w,h,u,P);q.restore();}
 else{q.fillStyle='#000';q.beginPath();q.moveTo(150,480);q.quadraticCurveTo(150,230,236,176);q.quadraticCurveTo(320,20,404,176);q.quadraticCurveTo(490,230,490,480);q.fill();}
 g.save();g.translate(X,Y-150);g.scale(z,z);g.translate(-320,-320);g.globalAlpha=1-out;for(const[a,b]of[[-4,0],[4,0],[0,-4]]){g.filter=lit>.5?'brightness(0) invert(1)':'brightness(0) invert(1) sepia(1) saturate(7) brightness(.9)';g.drawImage(cv2,a,b);}g.filter=has?(u>=0&&u<2?'brightness(2.4)':`brightness(${.03+lit*1.07})`):'brightness(0)';if(i===2&&u>=1){const o=mEase(ecIn(u,1,7))*34;for(const d of[-1,1]){g.save();g.beginPath();g.moveTo(-200,320-d*0+520*.62);g.lineTo(840,320-520*.62);g.lineTo(840,320+d*900);g.lineTo(-200,320+d*900);g.closePath();g.clip();g.drawImage(cv2,d*-o*.85,d*o*.6);g.restore();}}else g.drawImage(cv2,0,0);g.filter='none';
 if(!has){const k=ecIn(u,-14,-8);g.fillStyle=`rgb(${c})`;for(const d of[-1,1]){g.beginPath();g.ellipse(320+d*44,214,26,13*k,d*.25,0,7);g.fill();}}g.restore();
 // 등불을 든 미루: 밝아지는 순간 등이 켜지고, 등불을 크게 휘둘러 거울째 벤다
 if(i===2&&lit){const at=v=>{const up=mEase(ecIn(v,-12,-4)),sw=mEase(ecIn(v,-3,3)),a=-.15-up*.95+sw*3.6;return[320+Math.cos(a)*210,262+Math.sin(a)*(170+20*sw)];};for(let n=12;n>=0;n--){const[x,y]=at(u-n*.55),k=1-n/13;if(n){glow(x,y,70*k+16,'255,205,110',.5*k*lit*(1-out));continue;}glow(x,y+10,170,'255,205,110',.95*lit*(1-out));g.save();g.globalAlpha=lit*(1-out);g.translate(x,y);g.rotate(ecIn(u,-3,0)*(1-ecIn(u,3,8))*.9);g.translate(-21,-45);g.fillStyle='#c9a25a';g.fillRect(-7,24,56,9);g.fillRect(-7,84,56,9);g.fillRect(15,6,12,18);g.fillStyle='#ffe27a';g.fillRect(0,33,42,51);g.fillStyle='#fffbe0';g.fillRect(12,43,18,32);g.restore();}}
 // 아직 모르는 보스: 양옆에서 거대한 손이 나와 어둠을 찢어 연다
 if(!has){const inn=mEase(ecIn(u,-18,-6)),rip=mEase(ecIn(u,-1,6));for(const d of[-1,1]){g.save();g.globalAlpha=1-out;g.translate(320+d*(420-inn*360+rip*190),306+Math.sin(G.t/3)*2);g.scale(d,1);for(const[o,cc]of[[5,`rgb(${c})`],[0,'#0a0412']]){g.fillStyle=cc;g.beginPath();g.ellipse(120,10,90+o,62+o,0,0,7);g.fill();g.fillRect(120,-34-o,420,88+o*2);for(let k=0;k<4;k++){const y=-46+k*32;g.beginPath();g.moveTo(100,y-15-o);g.quadraticCurveTo(10,y-22-o,-46-o*2,y+12);g.quadraticCurveTo(20,y+10+o,100,y+17+o);g.fill();}}g.restore();}}
 g.globalAlpha=1;}
// 보스마다의 큰 기술
function ecStrike(i,u){const c=ECB[i][0],X=320,Y=222,o=mEase(ecIn(u,0,6)),f=1-ecIn(u,7,22);g.save();
 if(i===0&&u>=-1){const L=(a,v,m)=>{for(let k=0;k<4;k++)ecCrescent(X+(k-1.5)*78*m,Y+(k-1.5)*24,a,420,24,c,1-ecIn(v,6,15),mEase(ecIn(v-k*.6,0,5)));};L(2.2,u+1,1);if(u>=5)L(.94,u-5,-1);}
 if(i===1&&u<18){const p=u+ECIN,al=ecIn(p,4,14)*(1-ecIn(u,8,18)),r=(1-Math.pow(1-clamp(p/ECIN,0,1),2.2))*13;g.save();g.translate(X,Y);g.globalAlpha=al;for(let q=0;q<16;q++){g.fillStyle=['#ff78d6','#ffe27a','#7dd3ff','#7fe08a'][q%4];const a=r+q*.3927;g.beginPath();g.arc(0,0,232,a,a+.3927);g.arc(0,0,186,a+.3927,a,true);g.fill();}for(let q=0;q<16;q++){g.fillStyle=(q+(G.t/4|0))%2?'#fff':'#ffce54';g.beginPath();g.arc(Math.cos(q*.3927)*238,Math.sin(q*.3927)*238,6,0,7);g.fill();}g.fillStyle='#fff';g.beginPath();g.moveTo(-18,-252);g.lineTo(18,-252);g.lineTo(0,-200);g.fill();g.restore();
  if(u>=0&&u<11){const k=ecIn(u,0,10),r=24+k*k*420;g.save();g.globalAlpha=1-ecIn(u,5,11);g.translate(X,340-k*110);g.rotate(k*2.4);g.fillStyle='#fff';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle='#ff5a8a';g.beginPath();g.arc(0,0,r,3.1416,0);g.fill();g.fillStyle='#2a1a2a';g.fillRect(-r,-r*.05,r*2,r*.1);g.restore();}
  if(u>=0){g.globalAlpha=f;const z=1+(1-o)*2.5;g.translate(X,120);g.scale(z,z);g.rotate(-.08);g.font='130px G11';g.textAlign='center';g.textBaseline='middle';g.lineWidth=18;g.lineJoin='round';g.strokeStyle='#5a1048';g.strokeText('당첨!',0,0);g.fillStyle='#ffe27a';g.fillText('당첨!',0,0);}}
 if(i===2&&u>=0){for(const d of[-1,1])ecCrescent(X,Y,d>0?.62:2.52,430,26,c,f,o);g.translate(X,Y);g.globalAlpha=f;g.strokeStyle='#f2fcff';g.lineWidth=3;const N=13,P=(q,r)=>{const a=q*6.283/N+(r%37)*.012,R=r*o*(.88+.24*((q*7)%5)/5);return[Math.cos(a)*R,Math.sin(a)*R];};for(let q=0;q<N;q++){g.beginPath();g.moveTo(0,0);for(const r of[70,150,250,420])g.lineTo(...P(q,r));g.stroke();}for(const r of[70,150,250]){g.beginPath();for(let q=0;q<N;q++)q?g.lineTo(...P(q,r)):g.moveTo(...P(q,r));g.closePath();g.stroke();}}
 if(i===3&&u>=0){for(const v of[0,4]){const r=mEase(ecIn(u-v,0,9));if(r<=0)continue;g.globalAlpha=1-ecIn(u-v,3,12);g.strokeStyle='#dff4ff';g.lineWidth=16*(1-r)+3;g.beginPath();g.ellipse(490,452,440*r,90*r,0,0,7);g.stroke();}g.save();g.globalAlpha=f;g.translate(X,Y-10);g.rotate(.4-.4*o);g.strokeStyle='#eef8ff';g.lineCap='round';for(let q=0;q<6;q++){g.rotate(1.0472);const R=290*o;g.lineWidth=13*f+3;g.beginPath();g.moveTo(0,0);g.lineTo(0,-R);g.stroke();g.lineWidth=7*f+2;for(const v of[.35,.58,.8]){const w=R*.27*(1.2-v);g.beginPath();g.moveTo(-w,-R*v-w);g.lineTo(0,-R*v);g.lineTo(w,-R*v-w);g.stroke();}}g.restore();
  for(let q=0;q<11;q++){const v=ecIn(u-Math.abs(q-5)*.7,0,5);if(v<=0)continue;const x=20+q*60,y=210+(q*53%90)-(1-v)*330;g.globalAlpha=f;g.fillStyle='#7fb8ec';g.beginPath();g.moveTo(x-24,-20);g.lineTo(x+24,-20);g.lineTo(x,y);g.fill();g.fillStyle='#f4fbff';g.beginPath();g.moveTo(x-15,-20);g.lineTo(x+2,-20);g.lineTo(x-1,y-24);g.fill();}}
 if(i===4&&u>=0){g.globalAlpha=f;const w=150*Math.sin(Math.min(1,o)*1.571)*f;for(const[z,cc]of[[1.7,`rgba(${c},.35)`],[1.25,`rgb(${c})`],[1,'#050109']]){g.fillStyle=cc;g.beginPath();g.moveTo(X,-80);g.quadraticCurveTo(X+w*z*1.6,Y,X,560);g.quadraticCurveTo(X-w*z*1.6,Y,X,-80);g.fill();}}
 g.restore();}
// 이름이 쾅 박힌다
function ecName(i,u){const k=ecIn(u,-13,-7),a=k*(1-ecIn(u,9,17));if(a<=0)return;const e=ENEMIES[HIDDEN[i]],nm=e&&IMG[e.img]?e.name:'???',lf=i%2===0,x=lf?34:606,z=1+(1-k)*1.2;g.save();g.globalAlpha=a;g.translate(x,380);g.scale(z,z);g.textAlign=lf?'left':'right';g.textBaseline='middle';g.lineJoin='round';for(const[t,y,sz,c]of[[nm,0,60,'#ffe27a'],[nm==='???'?'......':ECB[i][1],44,30,`rgb(${ECB[i][0]})`]]){g.font=sz+'px G11';g.lineWidth=sz/5;g.strokeStyle='#120a02';g.strokeText(t,0,y);g.fillStyle=c;g.fillText(t,0,y);}g.restore();}
// 달빛으로 된 긴 칼. a는 칼끝이 향하는 각도
function ecBlade(x,y,a,L,al){g.save();g.translate(x,y);g.rotate(a);for(const[w,c,q]of[[13,ECG,.3],[6,ECG,.9],[2.5,'255,255,240',1]]){g.fillStyle=`rgba(${c},${q*al})`;g.beginPath();g.moveTo(8,-w*.6);g.quadraticCurveTo(L*.6,-w,L,w*.2);g.quadraticCurveTo(L*.55,w*.5,8,w*.6);g.fill();}g.restore();}
function ecCrescent(x,y,a,L,w,c,f,o){g.save();g.translate(x,y);g.rotate(a);for(const[q,col,al]of[[w*1.7,`rgb(${c})`,.35],[w,`rgb(${c})`,.95],[w*.3,'#fff',1]]){g.globalAlpha=al*f;g.fillStyle=col;const x1=-L+2*L*o;g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo((-L+x1)/2,-q*2,x1,0);g.quadraticCurveTo((-L+x1)/2,-q*.6,-L,0);g.fill();}g.restore();}
function ecHero(x,y,col,row,s,o){actor(imgOf('hero'),col,row,x,y,s,o);}
function eclScene(E){const t=E.t,T=ECT,M=ECM,hush=t>=T.hush-6,sx=rand(-E.shake,E.shake),sy=rand(-E.shake,E.shake),inn=ecIn(t,0,26);g.save();g.beginPath();g.rect(0,0,640,480);g.clip();g.globalAlpha=1;
 g.fillStyle=`rgba(3,2,10,${inn})`;g.fillRect(0,0,640,480);if(inn<1&&t<8){g.restore();return;}g.translate(sx,sy);
 const n=T.c.filter(c=>t>=c).length,k=n?t-T.c[n-1]:0,e=n?(n-1+mEase(ecIn(k,0,11)))/5*.93+(t>T.gather?.07*ecIn(t,T.gather+14,T.hush-8):0):0;
 // 정적: 검은 화면, 금빛 고리, 하루의 뒷모습
 if(hush){const h=t-T.hush+6,fade=ecIn(h,0,16);glow(320,206,250+Math.sin(G.t/9)*8,'255,196,60',.36*fade);g.fillStyle='#000';g.beginPath();g.arc(320,206,128,0,7);g.fill();
  for(let q=0;q<26;q++){const a=q*.2417+G.t*.0016,L=24+18*Math.sin(q*2.3+G.t/23);g.save();g.translate(320,206);g.rotate(a);g.globalAlpha=.22*fade;g.fillStyle='#ffc84a';g.beginPath();g.moveTo(126,-9);g.lineTo(130+L*2,0);g.lineTo(126,9);g.fill();g.restore();}
  for(const[w,c,al]of[[16,'255,190,50',.32],[7,'255,216,100',.75],[2.5,'255,252,230',1]]){g.strokeStyle=`rgba(${c},${al*fade})`;g.lineWidth=w;g.beginPath();g.arc(320,206,129,0,7);g.stroke();}
  if(t<T.line-8){const ht=ecIn(h,4,20);glow(320,276,70,'255,200,70',.6*ht);for(const[x,y]of[[-3,0],[3,0],[0,-3]])ecHero(280+x,220+y,1,0,5,{alpha:ht*.9,filter:'brightness(0) invert(1) sepia(1) saturate(7) brightness(.86)'});ecHero(280,220,1,0,5,{alpha:ht,filter:'brightness(.14)'});g.globalAlpha=ht;g.fillStyle='rgba(255,206,84,.5)';g.fillRect(272,300,96,2);g.globalAlpha=1;}
  // 다이아몬드 반지처럼 반짝
  const d=ecIn(t,T.line-20,T.line-12)*(1-ecIn(t,T.line-6,T.line+4));if(d>0){const X=320+Math.cos(ECA)*129,Y=206+Math.sin(ECA)*129;glow(X,Y,90*d,'255,250,220',1);g.fillStyle='#fff';g.save();g.translate(X,Y);for(const a of[0,1.571]){g.save();g.rotate(a);g.beginPath();g.moveTo(-90*d,0);g.lineTo(0,-3);g.lineTo(90*d,0);g.lineTo(0,3);g.fill();g.restore();}g.restore();}
  [...SKILLS.thousand.lastName].forEach((c,q)=>{const a=ecIn(t,T.hush+16+q*13,T.hush+24+q*13)*(1-ecIn(t,T.line-10,T.line-2));if(a<=0)return;g.save();g.globalAlpha=a;const x=122+q*132,z=1+(1-a)*.8;g.translate(x,400);g.scale(z,z);g.font='66px G11';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#7a5208';g.fillText(c,3,3);g.fillStyle='#fff2c4';g.fillText(c,0,0);g.restore();});
  if(t>=T.line){const o=ecIn(t,T.line,T.line+7);g.save();g.translate(330,226);g.rotate(ECA);g.fillStyle='rgba(255,206,84,.6)';g.fillRect(-460,-3,920*o,6);g.fillStyle='#fff';g.fillRect(-460,-1,920*o,2);g.restore();}
  if(E.fl>.03){g.fillStyle=`rgba(255,246,214,${Math.min(.9,E.fl)})`;g.fillRect(-30,-30,700,540);}g.restore();return;}
 // 카메라: 뛰어오르면 물이 아래로 멀어지고 달이 화면을 채운다
 const up=mEase(ecIn(t,T.leap,T.top)),W=ECW+up*330,R=M.r+up*70,mx=M.x,my=M.y+up*64+(1-mEase(ecIn(t,6,46)))*300,u=ecIn(t,T.gather,T.hush-6);
 g.globalAlpha=inn;const s=g.createLinearGradient(0,0,0,Math.min(480,W));s.addColorStop(0,'#07050f');s.addColorStop(1,`rgb(${46+e*34|0},${34+e*16|0},${50-e*30|0})`);g.fillStyle=s;g.fillRect(-30,-30,700,540);
 for(let q=0;q<70;q++){g.globalAlpha=inn*(.25+.6*Math.abs(Math.sin(G.t/26+q*1.7)));g.fillStyle=q%3?'#fff':'#ffe89a';const z=q%6?2:3,y=((q*83)%470+up*(40+q%5*26))%480;if(y<W)g.fillRect((q*137)%640,y,z,up>.05&&up<.95?z+16*(1-Math.abs(up-.5)*2):z);}g.globalAlpha=inn;
 // 달: 벨 때마다 그림자가 덮는다
 glow(mx,my,R*2.3,ECG,.42+.1*Math.sin(G.t/19));g.save();g.beginPath();g.rect(-30,-30,700,W+30);g.clip();g.translate(mx,my);const md=g.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);md.addColorStop(0,'#fff8d4');md.addColorStop(1,`rgb(255,${222-e*30|0},${118-e*50|0})`);g.fillStyle=md;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.fillStyle='rgba(190,130,30,.2)';for(const[x,y,r]of[[-40,-30,20],[28,-52,12],[44,14,24],[-16,42,16],[-62,20,9],[6,-6,10]]){const z=R/112;g.beginPath();g.arc(x*z,y*z,r*z,0,7);g.fill();}
 if(e>0){g.save();g.beginPath();g.arc(0,0,R+1,0,7);g.clip();const X=(1-e)*R*2,Y=-(1-e)*30;for(const[q,c]of[[10,'rgba(120,70,10,.45)'],[4,'rgba(70,38,6,.7)'],[0,'#0a0603']]){g.fillStyle=c;g.beginPath();g.arc(X,Y,R+2+q,0,7);g.fill();}g.restore();g.strokeStyle=`rgba(${ECH},${.35+e*.6})`;g.lineWidth=2+e*2;g.beginPath();g.arc(0,0,R,0,7);g.stroke();}g.restore();
 // 물과 상대
 if(W<500){g.fillStyle='#070509';g.fillRect(-30,W,700,540);g.fillStyle=`rgba(${ECG},.55)`;for(let y=0;y<13;y++){const w=R*(1-y*.05)*(.7+.3*Math.sin(G.t/11+y*1.9));g.globalAlpha=inn*(.75-y*.052);g.fillRect(mx-w+Math.sin(G.t/17+y)*7,W+5+y*9,w*2,3);}
  const h=t-(T.pass-6),hit1=h>=0&&h<18;g.save();g.globalAlpha=inn*.22;g.translate(0,W*2);g.scale(1,-1);ecFoe(E,W,{flt:'brightness(.5)'});g.restore();g.globalAlpha=inn;ecFoe(E,W,{dx:hit1?rand(-9,9):0,flt:hit1&&h<5?'brightness(6)':'brightness(.8)'});}
 // 달 앞의 거대한 히든보스
 const bi=T.c.findIndex(c=>t>=c-ECIN&&t<c+17),bu=bi<0?0:t-T.c[bi];if(bi>=0){if(bi===1)ecStrike(1,Math.min(bu,-.01));ecGiant(bi,bu);}
 // 허공에 남은 칼자국. 마지막에 칼로 빨려 든다
 for(let q=0;q<n;q++){const a=ECC[q],L=430*(1-u),z=T.c[q];g.save();g.translate(320,222);g.rotate(a);g.globalAlpha=(.5+.3*Math.sin(G.t/5+q))*(t-z<8?0:1)*(1-u*.4);g.fillStyle=`rgb(${ECH})`;g.beginPath();g.moveTo(-L,0);g.lineTo(0,-2.5);g.lineTo(L,0);g.lineTo(0,2.5);g.fill();g.restore();}
 // 하루
 const lit='brightness(1.25) sepia(.35)',dark='brightness(.07)';
 if(t<T.leap){const r=ecIn(t,T.run,T.pass),x=96+444*r,a=ecIn(t,16,34),Y=W-80;if(r>0&&r<1)for(let q=1;q<7;q++)ecHero(x-40-q*24,Y,3,0,5,{alpha:.13*(7-q),filter:lit});const land=r>=1,c=land?ecIn(t,T.leap-14,T.leap-4)*8:0;
  ecHero(x-40,Y+c,land?2:3,r>0&&!land?4:0,5,{alpha:a,filter:lit});if(t>T.run-22)ecBlade(x+(land?-14:14),W-36+c,land?2.5:r>0?2.9:.5-ecIn(t,T.run-22,T.run-4)*2.9,92,ecIn(t,T.run-22,T.run-8));
  const h=t-(T.pass-10);if(h>=0&&h<24)ecCrescent(320,W-74,-.06,330,16,ECG,1-ecIn(h,8,24),mEase(ecIn(h,0,6)));}
 else{const pos=q=>{if(q<T.top){const v=mEase(ecIn(q,T.leap,T.top));return[540+(ECP[0][0]-540)*v,W-40+(ECP[0][1]-(W-40))*v-Math.sin(v*3.14)*70];}const m=T.c.filter(c=>q>=c-5).length;if(!m)return ECP[0];const v=mEase(ecIn(q,T.c[m-1]-5,T.c[m-1]+3)),A=ECP[m-1],Z=ECP[m];return[A[0]+(Z[0]-A[0])*v,A[1]+(Z[1]-A[1])*v];};
  const [x,y0]=pos(t),y=y0+(t>=T.top?Math.sin(G.t/14)*3:0),z=5+up*.6,nx=T.c.find(c=>t<c),w=nx?ecIn(t,nx-16,nx-6):0;
  for(let q=5;q>0;q--){const o=pos(t-q*1.2);if(Math.hypot(o[0]-x,o[1]-y0)>9)ecHero(o[0]-8*z,o[1]-8*z,2,0,z,{alpha:.12*(6-q),filter:'brightness(0) invert(1) sepia(1) saturate(6)'});}
  const side=n%2?1:-1,bs=t<T.top?-1.9:t>=T.gather?-1.571:n&&k<9?(side>0?.5:2.6):side>0?-.7-w*1.2:-2.4+w*1.2;
  if(t>T.gather)glow(x,y-70,60+90*u,ECG,.9*u);for(const[a,b]of[[-3,0],[3,0],[0,-3]])ecHero(x-8*z+a,y-8*z+b,t>=T.gather?1:side>0?3:2,0,z,{alpha:.9,filter:'brightness(0) invert(1) sepia(1) saturate(7) brightness(.9)'});ecHero(x-8*z,y-8*z,t>=T.gather?1:side>0?3:2,0,z,{filter:dark});ecBlade(x+(t>=T.gather?0:side*16),y-(t>=T.gather?34:2),bs,96+u*70,1);}
 // 달을 가르는 칼빛
 if(n&&k<24&&t<T.gather+8){const a=ECC[n-1],o=mEase(ecIn(k,0,6)),f=1-ecIn(k,7,24);ecCrescent(320,222,a,430,30+n*3,ECG,f,o);ecCrescent(320,222,a+.07,400,11,ECH,f,mEase(ecIn(k,3,9)));}
 if(bi>=0&&bu>=0)ecStrike(bi,bu);
 for(const b of E.bits){g.save();g.globalAlpha=1-b.t/b.l;g.translate(b.x,b.y+(b.y>0&&up<1?up*200:0));g.rotate(b.t*.14+b.r);g.fillStyle=b.c;if(b.k==='flake')for(let q=0;q<3;q++){g.rotate(1.0472);g.fillRect(-b.r,-1.5,b.r*2,3);}else if(b.k==='cap'){g.beginPath();g.arc(0,0,b.r,0,3.15);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,b.r,3.14,6.29);g.fill();}else if(b.k==='straw')g.fillRect(-b.r*3,-2,b.r*6,4);else if(b.k==='glass'){g.beginPath();g.moveTo(-b.r,-b.r*.6);g.lineTo(b.r*1.3,0);g.lineTo(-b.r*.2,b.r*1.4);g.fill();}else g.fillRect(-b.r/2,-b.r/2,b.r,b.r);g.restore();}
 g.translate(-sx,-sy);
 // 남은 달빛이 칼끝으로 빨려 들어간다
 if(u>0){for(let q=0;q<54;q++){const a=q*2.4,r=(1-((u*2.4+q*.071)%1))*400;g.globalAlpha=u*.85;g.strokeStyle=q%3?`rgb(${ECG})`:'#fff';g.lineWidth=2;g.beginPath();g.moveTo(320+Math.cos(a)*r,130+Math.sin(a)*r);g.lineTo(320+Math.cos(a)*(r+44*u),130+Math.sin(a)*(r+44*u));g.stroke();}g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${u*u*.6})`;g.fillRect(0,0,640,480);}
 if(E.fl>.03){g.globalAlpha=1;g.fillStyle=`rgba(${ECH},${Math.min(.75,E.fl*.8)})`;g.fillRect(0,0,640,480);}
 g.globalAlpha=1;const bar=46*mEase(ecIn(t,4,30))*(1-up*.4);g.fillStyle='#000';g.fillRect(0,0,640,bar);g.fillRect(0,480-bar,640,bar);
 if(bi>=0)ecName(bi,bu);
 if(G.S.flags.eclSeen&&t>24&&t<T.gather)text('확인: 건너뛰기',624,14,{small:1,align:'right',color:'#77748a'});
 g.restore();}
