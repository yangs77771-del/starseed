'use strict';
// ───── 개기월식 ───── 달빛 난무의 최종 각성. 노히트로 이긴 히든보스 다섯의 힘이 하나씩 달을 가리고, 마지막에 화면이 통째로 깨진다
// 순서: 달이 뜬다 → 다섯 번의 협공(ECT.a부터 48칸씩) → 힘이 모인다 → 정적 → 선 하나 → 화면이 깨진다
const ECT={a:54,n:48,hit:24,gather:294,hush:344,line:436,cut:460,end:540},ECM={x:320,y:158,r:112},ECW=318;
// 색, 기술 이름. 아직 기록이 없는 보스는 그림자와 ???로 나온다
const ECB=[['255,206,96','지푸라기 발톱'],['255,120,214','당첨 룰렛'],['130,220,255','거울 베기'],['226,240,255','한겨울의 숨'],['168,96,255','어둠의 문']];
const ecIn=(t,a,b)=>clamp((t-a)/(b-a),0,1),ecRec=i=>!!(G.S.nh||{})[HIDDEN[i]];
async function eclShow(m,t){const E=B.ecl={t:0,m,tg:t,bits:[],shake:0,fl:0,vol:null};if(BGM.cur)E.vol=BGM.cur.volume;while(B&&B.ecl===E&&E.t<ECT.cut+16)await wait(1);G.S.flags.eclSeen=1;}
function ecBits(E,n,o){for(let i=0;i<n;i++){const a=rand(0,6.3),v=rand(o.v0||2,o.v||9);E.bits.push({x:o.x??ECM.x,y:o.y??ECW-70,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),g:o.g??.12,t:0,l:rand(24,o.l||56),r:rand(2,o.r||6),c:pick(o.c),k:o.k});}}
function eclTick(E){const t=++E.t,T=ECT;
 if(t>30&&t<T.hush-4&&G.S.flags.eclSeen&&(hit.ok||hit.no)){hit.ok=hit.no=false;E.bits=[];E.t=T.hush-4;return;}
 if(t===2){sfx('spirit',.6);sfx('whoosh',.5);}
 const i=Math.floor((t-T.a)/T.n),k=(t-T.a)%T.n;
 if(t>=T.a&&i<5){if(k===0)sfx(['whoosh','move','spirit','magic','spirit'][i],[.7,1.4,1.5,1.3,.45][i]);if(i===1&&k<T.hit&&k%5===0)sfx('move',1.2+k*.03);
  if(k===T.hit){E.shake=18;E.fl=1;const c=ECB[i][0];sfx('impact',[.9,1.1,1.2,1,.5][i]);sfx(['slash','coin','slash','slash','whoosh'][i],[.6,1,1.5,1.9,.5][i]);
   if(i===0)ecBits(E,46,{c:['#ffce60','#e09a30','#fff0b8'],k:'straw',v:11});if(i===1){ecBits(E,30,{c:['#ff78d6','#7dd3ff','#ffe27a','#7fe08a'],k:'cap',v:10,up:3,g:.3,r:9,l:70});}
   if(i===2){ecBits(E,40,{c:['#dff6ff','#82dcff','#fff'],k:'glass',v1:12,r:9});ecBits(E,46,{x:530,y:ECW-104,v0:4,c:['#dff6ff','#5fb4e8','#fff','#bfe8ff'],k:'glass',v1:10,r:13,g:.26,up:2,l:64});}if(i===3){ecBits(E,44,{c:['#fff','#d4ecff','#9fd0ff'],k:'flake',v:9,r:8,g:.05,l:66});ecBits(E,24,{c:['#bfe0ff','#fff'],k:'glass',v:11,r:8,g:.3,up:2});};if(i===4)ecBits(E,50,{c:['#a860ff','#4a1a90','#e6ccff'],v:8,g:-.08});}}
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
  if(k>5){g.strokeStyle='rgba(255,226,214,.85)';g.lineWidth=1.5;g.stroke();}g.restore();}
 const f=1-clamp(k/22,0,1);if(f>0){g.save();g.translate(330,226);g.rotate(ECA);for(const[w,c,al]of[[70,'255,50,50',.4],[30,'255,120,90',.8],[9,'255,255,255',1]]){g.fillStyle=`rgba(${c},${al*f})`;g.beginPath();g.moveTo(-560,0);g.quadraticCurveTo(0,-w*f,560,0);g.quadraticCurveTo(0,w*f,-560,0);g.fill();}g.restore();}}
const ecFoe=(E,o={})=>{const f=E.tg,q=f.e.sheet;g.save();if(o.flt)g.filter=o.flt;if(q){const s=Math.min(q[3],168/q[1]);drawSheet(f.e,ECM.x+(o.dx||0),ECW,s,0);}else g.drawImage(IMG[f.e.img],0,0,16,16,ECM.x-52+(o.dx||0),ECW-104,104,104);g.restore();};
// 히든보스의 모습 (그림이 아직 없으면 물음표 모양 그림자)
function ecBoss(i,x,by,al){const e=ENEMIES[HIDDEN[i]],c=ECB[i][0],known=ecRec(i);g.save();g.globalAlpha=al;glow(x,by-90,150,c,.5);g.globalAlpha=al;
 if(e&&IMG[e.img]){g.filter=known?'brightness(1.1)':'brightness(0)';if(e.sheet)drawSheet(e,x,by,220/e.sheet[1]);else g.drawImage(IMG[e.img],0,0,16,16,x-96,by-192,192,192);g.filter='none';}
 else{g.fillStyle='#060309';g.beginPath();g.moveTo(x-74,by);g.quadraticCurveTo(x-80,by-120,x-34,by-150);g.quadraticCurveTo(x,by-226,x+34,by-150);g.quadraticCurveTo(x+80,by-120,x+74,by);g.fill();g.fillStyle=`rgb(${c})`;for(const d of[-1,1]){if(i===3)star(x+d*20,by-142,11,`rgb(${c})`);else g.fillRect(x+d*20-10,by-146,20,5);}}
 g.restore();}
// 미루: 물에서 솟은 큰 거울 속에 꺼진 등을 안고 서 있다. 베는 순간 거울이 깨지고 등이 켜진다
let ecMiruImg=null;const ecMiru=()=>{if(!ecMiruImg){const i=IMG.lumi,c=ecMiruImg=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=16;x.imageSmoothingEnabled=false;x.filter='hue-rotate(205deg) saturate(.75) brightness(1.15)';x.translate(16,0);x.scale(-1,1);x.drawImage(i,0,0,16,16,0,0,16,16);}return ecMiruImg;};
const ECK=[[-.3,82],[.55,76],[1.3,96],[2.1,90],[2.9,78],[3.7,84],[4.5,98],[5.3,88]]; // 금이 가는 각도와 길이
function ecMirror(x,al,k){const h=k-ECT.hit,rise=(1-mEase(clamp(k/16,0,1)))*230,known=ecRec(2),cy=ECW-104+rise,W=66,H=98,oval=(w,q)=>{g.beginPath();g.ellipse(x,cy,w,q,0,0,7);};g.save();g.globalAlpha=al;g.beginPath();g.rect(-40,-40,720,ECW+40);g.clip();glow(x,cy,190,'130,220,255',.45);
 // 틀
 g.fillStyle='#2a4a78';oval(W+15,H+15);g.fill();g.fillStyle='#8fc4ea';oval(W+11,H+11);g.fill();g.fillStyle='#4a78aa';oval(W+5,H+5);g.fill();for(let q=0;q<16;q++){const a=q*.3927;g.fillStyle=q%4?'#d8f0ff':'#fff';g.beginPath();g.arc(x+Math.cos(a)*(W+9),cy+Math.sin(a)*(H+9),q%4?3:6,0,7);g.fill();}star(x,cy-H-14,15,'#d8f0ff');star(x,cy-H-14,7,'#fff');
 // 유리 속의 밤
 oval(W,H);g.clip();const s=g.createLinearGradient(x-W,cy-H,x+W,cy+H);s.addColorStop(0,'#2b5a94');s.addColorStop(.5,'#10244e');s.addColorStop(1,'#1d4478');g.fillStyle=s;g.fillRect(x-W,cy-H,W*2,H*2);g.fillStyle='rgba(150,215,255,.25)';for(let q=0;q<6;q++)g.fillRect(x-W+((q*37+G.t*.4)%120),cy+34+q*10,38,2);
 const lit=known&&h>=0?clamp(h/8,0,1):0,my=cy-58+Math.sin(G.t/16)*2;if(lit)glow(x,cy+30,110,'255,205,110',.75*lit);g.filter=known?'none':'brightness(0)';g.drawImage(ecMiru(),x-56,my,112,112);g.filter='none';if(!known){g.fillStyle='#82dcff';for(const d of[-1,1])g.fillRect(x+d*17-5,my+52,10,10);}
 g.fillStyle='#c9a25a';g.fillRect(x-13,my+80,26,5);g.fillRect(x-13,my+108,26,5);g.fillRect(x-3,my+72,6,8);g.fillStyle=lit?'#ffe27a':'#59658c';g.fillRect(x-9,my+85,18,23);if(lit){g.fillStyle='#fffbe0';g.fillRect(x-4,my+90,8,14);}
 // 유리에 스치는 빛
 const gx=x-W*2+((k*7)%260);g.fillStyle='rgba(255,255,255,.2)';for(const[o,w]of[[0,22],[32,8]]){g.beginPath();g.moveTo(gx+o,cy+H);g.lineTo(gx+o+w,cy+H);g.lineTo(gx+o+w+70,cy-H);g.lineTo(gx+o+70,cy-H);g.fill();}
 if(h>=0){g.globalAlpha=al*(1-.75*clamp((h-3)/9,0,1));g.strokeStyle='#f2fcff';g.lineWidth=2.5;for(const[a,l]of ECK){const p=[Math.cos(a+.2)*l*.45,Math.sin(a+.2)*l*.45];g.beginPath();g.moveTo(x,cy);g.lineTo(x+p[0],cy+p[1]);g.lineTo(x+Math.cos(a)*l*1.3,cy+Math.sin(a)*l*1.3);g.stroke();}for(const r of[26,56]){g.beginPath();ECK.forEach(([a],q)=>{const X=x+Math.cos(a+.1)*r,Y=cy+Math.sin(a+.1)*r*1.2;q?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.stroke();}}
 g.restore();}
function ecCrescent(x,y,a,L,w,c,f,o){g.save();g.translate(x,y);g.rotate(a);for(const[q,col,al]of[[w*1.7,`rgb(${c})`,.35],[w,`rgb(${c})`,.95],[w*.3,'#fff',1]]){g.globalAlpha=al*f;g.fillStyle=col;const x1=-L+2*L*o;g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo((-L+x1)/2,-q*2,x1,0);g.quadraticCurveTo((-L+x1)/2,-q*.6,-L,0);g.fill();}g.restore();}
function ecHero(x,y,col,row,s,o){actor(imgOf('hero'),col,row,x,y,s,o);}
function eclScene(E){const t=E.t,T=ECT,M=ECM,hush=t>=T.hush-6,sx=rand(-E.shake,E.shake),sy=rand(-E.shake,E.shake),inn=ecIn(t,0,26);g.save();g.beginPath();g.rect(0,0,640,480);g.clip();g.globalAlpha=1;
 g.fillStyle=`rgba(3,2,10,${inn})`;g.fillRect(0,0,640,480);if(inn<1&&t<8){g.restore();return;}g.translate(sx,sy);
 const i=Math.floor((t-T.a)/T.n),k=(t-T.a)%T.n,act=t>=T.a&&i<5,done=clamp(t<T.a?0:i+(act?mEase(ecIn(k,T.hit,T.hit+14)):0),0,5),e=done/5,my=M.y+(1-mEase(ecIn(t,6,50)))*300;
 // 정적: 검은 화면, 붉은 고리, 하루의 뒷모습
 if(hush){const h=t-T.hush+6,fade=ecIn(h,0,16);glow(320,206,250+Math.sin(G.t/9)*8,'255,40,30',.34*fade);g.fillStyle='#000';g.beginPath();g.arc(320,206,128,0,7);g.fill();
  for(let q=0;q<26;q++){const a=q*.2417+G.t*.0016,L=24+18*Math.sin(q*2.3+G.t/23);g.save();g.translate(320,206);g.rotate(a);g.globalAlpha=.22*fade;g.fillStyle='#ff5a3c';g.beginPath();g.moveTo(126,-9);g.lineTo(130+L*2,0);g.lineTo(126,9);g.fill();g.restore();}
  for(const[w,c,al]of[[16,'255,50,36',.3],[7,'255,110,80',.7],[2.5,'255,236,220',1]]){g.strokeStyle=`rgba(${c},${al*fade})`;g.lineWidth=w;g.beginPath();g.arc(320,206,129,0,7);g.stroke();}
  if(t<T.line-8){const ht=ecIn(h,4,20);glow(320,276,70,'255,60,40',.6*ht);for(const[x,y]of[[-3,0],[3,0],[0,-3]])ecHero(280+x,220+y,1,0,5,{alpha:ht*.9,filter:'brightness(0) invert(1) sepia(1) hue-rotate(310deg) saturate(6) brightness(.8)'});ecHero(280,220,1,0,5,{alpha:ht,filter:'brightness(.14)'});g.globalAlpha=ht;g.fillStyle='rgba(255,90,60,.5)';g.fillRect(272,300,96,2);g.globalAlpha=1;}
  // 다이아몬드 반지처럼 반짝
  const d=ecIn(t,T.line-20,T.line-12)*(1-ecIn(t,T.line-6,T.line+4));if(d>0){const X=320+Math.cos(ECA)*129,Y=206+Math.sin(ECA)*129;glow(X,Y,90*d,'255,240,230',1);g.fillStyle='#fff';g.save();g.translate(X,Y);for(const a of[0,1.571]){g.save();g.rotate(a);g.beginPath();g.moveTo(-90*d,0);g.lineTo(0,-3);g.lineTo(90*d,0);g.lineTo(0,3);g.fill();g.restore();}g.restore();}
  [...SKILLS.thousand.lastName].forEach((c,q)=>{const a=ecIn(t,T.hush+16+q*13,T.hush+24+q*13)*(1-ecIn(t,T.line-10,T.line-2));if(a<=0)return;g.save();g.globalAlpha=a;const x=122+q*132,z=1+(1-a)*.8;g.translate(x,400);g.scale(z,z);g.font='66px G11';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#7a0f12';g.fillText(c,3,3);g.fillStyle='#ffe4da';g.fillText(c,0,0);g.restore();});
  if(t>=T.line){const o=ecIn(t,T.line,T.line+7);g.save();g.translate(330,226);g.rotate(ECA);g.fillStyle='rgba(255,70,60,.5)';g.fillRect(-460,-3,920*o,6);g.fillStyle='#fff';g.fillRect(-460,-1,920*o,2);g.restore();}
  if(E.fl>.03){g.fillStyle=`rgba(255,235,225,${Math.min(.9,E.fl)})`;g.fillRect(-30,-30,700,540);}g.restore();return;}
 // 하늘, 별, 달
 g.globalAlpha=inn;const s=g.createLinearGradient(0,0,0,ECW);s.addColorStop(0,'#05030f');s.addColorStop(1,`rgb(${24+e*70|0},${18-e*8|0},${58-e*36|0})`);g.fillStyle=s;g.fillRect(-30,-30,700,ECW+30);
 for(let q=0;q<60;q++){g.globalAlpha=inn*(.25+.6*Math.abs(Math.sin(G.t/26+q*1.7)));g.fillStyle='#fff';const z=q%6?2:3;g.fillRect((q*137)%640,(q*83)%(ECW-20),z,z);}g.globalAlpha=inn;
 const mc=[255,250-e*110|0,232-e*160|0];glow(M.x,my,M.r*2.2,mc.join(','),.5);g.save();g.beginPath();g.rect(-30,-30,700,ECW+30);g.clip();g.translate(M.x,my);g.fillStyle=`rgb(${mc})`;g.beginPath();g.arc(0,0,M.r,0,7);g.fill();g.fillStyle='rgba(90,40,60,.22)';for(const[x,y,r]of[[-40,-30,20],[28,-52,12],[44,14,24],[-16,42,16],[-62,20,9],[6,-6,10]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}
 if(e>0){g.beginPath();g.arc(0,0,M.r+1,0,7);g.clip();g.fillStyle='#07030b';g.beginPath();g.arc((1-e)*M.r*2,-(1-e)*30,M.r+2,0,7);g.fill();}g.restore();
 // 물: 달빛이 길게 비친다
 g.fillStyle='#04030c';g.fillRect(-30,ECW,700,200);g.fillStyle=`rgba(${mc},.5)`;for(let y=0;y<13;y++){const w=(M.r*(1-e*.72))*(1-y*.05)*(.7+.3*Math.sin(G.t/11+y*1.9));g.globalAlpha=inn*(.75-y*.052);g.fillRect(M.x-w+Math.sin(G.t/17+y)*7,ECW+5+y*9,w*2,3);}g.globalAlpha=inn;
 for(let q=0;q<5;q++)if(done>=q+.5){const a=-1.571+(q-2)*.52+(t>T.gather?ecIn(t,T.gather,T.hush)*3:0),r=(M.r+40)*(1-ecIn(t,T.gather+18,T.hush-6)),x=M.x+Math.cos(a)*r,y=M.y+24+Math.sin(a)*r;glow(x,y,30,ECB[q][0],.9);star(x,y,9+Math.sin(G.t/7+q)*1.5,`rgb(${ECB[q][0]})`);star(x,y,4,'#fff');}
 // 협공
 const lf=act&&i%2===1,bx=lf?110:530,hx=act?(lf?470:96):96;
 if(act){const c=ECB[i][0],u=k/T.hit,bo=ecIn(k,0,10)*(1-ecIn(k,38,47));if(i===2)ecMirror(bx,bo,k);else ecBoss(i,bx+(lf?-1:1)*(1-mEase(ecIn(k,0,14)))*90,ECW+6,bo);
  if(i===1&&k<34){g.save();g.translate(M.x,ECW-70);const w=k<T.hit?k*.42:T.hit*.42,z=mEase(ecIn(k,0,12)),al=1-ecIn(k,26,34);for(let q=0;q<8;q++){g.globalAlpha=al*.75;g.fillStyle=['#ff78d6','#ffe27a','#7dd3ff','#7fe08a'][q%4];g.beginPath();g.arc(0,0,130*z,w+q*.785,w+q*.785+.785);g.arc(0,0,92*z,w+q*.785+.785,w+q*.785,true);g.fill();}g.globalAlpha=al;g.fillStyle='#fff';g.beginPath();g.moveTo(-10,-146*z);g.lineTo(10,-146*z);g.lineTo(0,-122*z);g.fill();g.restore();}
  if(i===4){g.save();for(let q=0;q<5;q++){const r=((q*34+170-k*6)%170+170)%170;g.globalAlpha=ecIn(k,0,8)*(1-ecIn(k,26,36))*(r/170);g.strokeStyle=`rgb(${c})`;g.lineWidth=4;g.beginPath();g.ellipse(M.x,ECW-70,r,r*.8,k*.05+q,0,5.2);g.stroke();}g.restore();}}
 const hurtK=act?k-T.hit:-1,hit1=hurtK>=0&&hurtK<16;g.save();g.globalAlpha=inn*.22;g.translate(0,ECW*2);g.scale(1,-1);ecFoe(E,{flt:'brightness(.5)'});g.restore();g.globalAlpha=inn;ecFoe(E,{dx:hit1?rand(-9,9):0,flt:hit1&&hurtK<5?'brightness(6)':`brightness(${1-e*.45})`});
 // 하루
 if(t<T.gather){const mv=act?ecIn(k,16,T.hit):0,dash=act&&k>=T.hit&&k<T.hit+18,a=dash?0:act?ecIn(k,0,8):ecIn(t,20,40);if(a>0){if(act&&i===2&&k>12){const X=640-(hx-40+(M.x-hx)*mv*.8)-80,F='hue-rotate(195deg) saturate(.7) brightness(1.35)';if(mv>0&&mv<1)for(let q=1;q<5;q++)ecHero(X+q*20,ECW-80,2,0,5,{alpha:.16*(5-q),filter:F});ecHero(X,ECW-80,2,mv>0?4:0,5,{alpha:ecIn(k,12,17)*(1-mv*.5),filter:F});}if(mv>0&&mv<1)for(let q=1;q<5;q++)ecHero(hx-40+(M.x-hx)*mv*.8-(lf?-1:1)*q*20,ECW-80,lf?2:3,0,5,{alpha:.16*(5-q),filter:'brightness(1.6)'});ecHero(hx-40+(M.x-hx)*mv*.8,ECW-80,lf?2:3,mv>0?4:0,5,{alpha:a*(1-mv*.5)});}}
 if(act&&hurtK>=0){const c=ECB[i][0],o=mEase(ecIn(hurtK,0,6)),f=1-ecIn(hurtK,6,23),Y=ECW-72;
  if(i===0)for(const d of[-1,0,1])ecCrescent(M.x+d*46,Y+d*14,2.25,215,20,c,f,mEase(ecIn(hurtK-Math.abs(d)*2,0,6)));
  if(i===1){g.save();g.globalAlpha=f;const z=1+(1-o)*2;g.translate(M.x,Y-50);g.scale(z,z);g.rotate(-.1);g.font='66px G11';g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.strokeStyle='#5a1048';g.strokeText('당첨!',0,0);g.fillStyle='#ffe27a';g.fillText('당첨!',0,0);g.restore();ecCrescent(M.x,Y,-.35,230,22,c,f,o);}
  if(i===2){for(const d of[-1,1]){ecCrescent(M.x,Y,d>0?.62:2.52,240,20,c,f,o);ecCrescent(M.x+d*10,Y-34,d>0?.36:2.78,250,12,d>0?'255,150,210':c,f,mEase(ecIn(hurtK,3,9)));}g.save();g.translate(M.x,Y);g.globalAlpha=f;g.strokeStyle='#eafaff';g.lineWidth=2;for(let q=0;q<11;q++){const a=q*.571+.2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a+.12)*90*o,Math.sin(a+.12)*90*o);g.lineTo(Math.cos(a)*230*o,Math.sin(a)*230*o);g.stroke();}g.restore();}
  // 눈의 여왕: 커다란 눈꽃이 피면서 고드름이 꽂히고, 상대가 얼음에 갇힌다
  if(i===3){g.save();g.globalAlpha=f;g.translate(M.x,Y-20);g.rotate(.26-.26*o);g.strokeStyle=`rgb(${c})`;g.lineCap='round';for(let q=0;q<6;q++){g.rotate(1.0472);const R=205*o;g.lineWidth=9*f+2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-R);g.stroke();g.lineWidth=5*f+1;for(const u of[.4,.65,.86]){const w=R*.27*(1.2-u);g.beginPath();g.moveTo(-w,-R*u-w);g.lineTo(0,-R*u);g.lineTo(w,-R*u-w);g.stroke();}}g.restore();
   for(let q=0;q<7;q++){const u=ecIn(hurtK-1-Math.abs(q-3)*.8,0,5);if(u<=0)continue;const x=M.x+(q-3)*44,y=ECW+8-(1-u)*330,h=120+(q%2)*46;g.globalAlpha=f;g.fillStyle='#7fb8ec';g.beginPath();g.moveTo(x-14,y-h);g.lineTo(x+14,y-h);g.lineTo(x,y);g.fill();g.fillStyle='#f4fbff';g.beginPath();g.moveTo(x-9,y-h);g.lineTo(x+1,y-h);g.lineTo(x-1,y-14);g.fill();}
   g.globalAlpha=f*.5*ecIn(hurtK,3,7);g.fillStyle='#a8d8ff';g.beginPath();g.moveTo(M.x-84,ECW+8);g.lineTo(M.x-66,Y-60);g.lineTo(M.x-12,Y-128);g.lineTo(M.x+58,Y-80);g.lineTo(M.x+86,ECW+8);g.fill();g.globalAlpha=1;}
  if(i===4){g.save();g.globalAlpha=f;const w=58*Math.sin(Math.min(1,o)*1.571)*f;for(const[z,cc]of[[1.9,`rgba(${c},.4)`],[1.3,`rgb(${c})`],[1,'#050109']]){g.fillStyle=cc;g.beginPath();g.moveTo(M.x,-60);g.quadraticCurveTo(M.x+w*z*1.6,Y,M.x,ECW+130);g.quadraticCurveTo(M.x-w*z*1.6,Y,M.x,-60);g.fill();}g.restore();}}
 for(const b of E.bits){g.save();g.globalAlpha=1-b.t/b.l;g.translate(b.x,b.y);g.rotate(b.t*.14+b.r);g.fillStyle=b.c;if(b.k==='star')star(0,0,b.r*1.5,b.c);else if(b.k==='flake')for(let q=0;q<3;q++){g.rotate(1.0472);g.fillRect(-b.r,-1.2,b.r*2,2.4);}else if(b.k==='cap'){g.beginPath();g.arc(0,0,b.r,0,3.15);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,b.r,3.14,6.29);g.fill();}else if(b.k==='straw')g.fillRect(-b.r*2.5,-1.5,b.r*5,3);else if(b.k==='glass'){g.beginPath();g.moveTo(-b.r,-b.r*.6);g.lineTo(b.r*1.3,0);g.lineTo(-b.r*.2,b.r*1.4);g.fill();}else g.fillRect(-b.r/2,-b.r/2,b.r,b.r);g.restore();}
 g.translate(-sx,-sy);
 // 힘이 모이며 빨려 들어간다
 if(t>=T.gather){const u=ecIn(t,T.gather,T.hush-6);for(let q=0;q<40;q++){const a=q*2.4,r=(1-((u*2.2+q*.071)%1))*380;g.globalAlpha=u*.8;g.strokeStyle=`rgb(${ECB[q%5][0]})`;g.lineWidth=2;g.beginPath();g.moveTo(M.x+Math.cos(a)*r,M.y+24+Math.sin(a)*r);g.lineTo(M.x+Math.cos(a)*(r+34*u),M.y+24+Math.sin(a)*(r+34*u));g.stroke();}g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${u*.55})`;g.fillRect(0,0,640,480);}
 if(E.fl>.03){g.globalAlpha=1;g.fillStyle=`rgba(${act?ECB[i][0]:'255,235,225'},${Math.min(.75,E.fl*.8)})`;g.fillRect(0,0,640,480);}
 g.globalAlpha=1;const bar=46*mEase(ecIn(t,4,30));g.fillStyle='#000';g.fillRect(0,0,640,bar);g.fillRect(0,480-bar,640,bar);
 if(act){const a=ecIn(k,4,12)*(1-ecIn(k,40,47)),e2=ENEMIES[HIDDEN[i]],nm=ecRec(i)?(e2?e2.name:i===2?'미루':'')+'  '+ECB[i][1]:'???';g.globalAlpha=a;text(nm,lf?30-(1-a)*30:610+(1-a)*30,444,{align:lf?'left':'right',color:`rgb(${ECB[i][0]})`});g.globalAlpha=1;}
 if(G.S.flags.eclSeen&&t>24&&t<T.gather)text('확인: 건너뛰기',624,14,{small:1,align:'right',color:'#77748a'});
 g.restore();}
