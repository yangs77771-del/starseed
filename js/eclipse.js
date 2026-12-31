'use strict';
// ───── 개기월식 ───── 달빛 난무의 최종 각성. 하루 혼자 노란 보름달 앞까지 뛰어올라 달을 다섯 번 베고, 마지막에 화면이 통째로 깨진다
// 순서: 달이 뜬다 → 물 위를 달려 스쳐 벤다 → 달까지 뛰어오른다 → 벨 때마다 달이 가려진다(ECT.c) → 빛이 칼에 모인다 → 정적 → 선 하나 → 화면이 깨진다
const ECT={run:48,pass:64,leap:88,top:124,c:[136,164,188,208,224],gather:242,hush:290,line:382,cut:406,end:486},ECM={x:320,y:158,r:112},ECW=318;
const ECG='255,206,84',ECH='255,240,180'; // 노란 달빛, 밝은 달빛
// 달을 벨 때마다 하루가 옮겨 가는 자리와 칼자국 각도
const ECP=[[320,250],[196,196],[446,190],[222,286],[424,300],[320,226]],ECC=[-.5,.42,-1.05,1.0,.02];
// 전설 장면(js/world.js)의 다섯 빛. 히든보스 다섯의 색이다
const ECB=['255,206,96','255,120,214','130,220,255','226,240,255','168,96,255'].map(c=>[c]);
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
 const i=T.c.indexOf(t);if(i>=0){E.shake=16+i*3;E.fl=.55+i*.09;sfx('slash',.9+i*.18);sfx('impact',1.2-i*.1);if(i===4)sfx('power',.8);const a=ECC[i];for(let q=-4;q<=4;q++)ecBits(E,7,{x:320+Math.cos(a)*q*52,y:222+Math.sin(a)*q*52,c:['#fff','#ffe89a','#ffce54','#e09a30'],v:7,g:.1,r:7,l:52,k:q%2?'glass':''});}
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
 for(const b of E.bits){g.save();g.globalAlpha=1-b.t/b.l;g.translate(b.x,b.y+(b.y>0&&up<1?up*200:0));g.rotate(b.t*.14+b.r);g.fillStyle=b.c;if(b.k==='glass'){g.beginPath();g.moveTo(-b.r,-b.r*.6);g.lineTo(b.r*1.3,0);g.lineTo(-b.r*.2,b.r*1.4);g.fill();}else g.fillRect(-b.r/2,-b.r/2,b.r,b.r);g.restore();}
 g.translate(-sx,-sy);
 // 남은 달빛이 칼끝으로 빨려 들어간다
 if(u>0){for(let q=0;q<54;q++){const a=q*2.4,r=(1-((u*2.4+q*.071)%1))*400;g.globalAlpha=u*.85;g.strokeStyle=q%3?`rgb(${ECG})`:'#fff';g.lineWidth=2;g.beginPath();g.moveTo(320+Math.cos(a)*r,130+Math.sin(a)*r);g.lineTo(320+Math.cos(a)*(r+44*u),130+Math.sin(a)*(r+44*u));g.stroke();}g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${u*u*.6})`;g.fillRect(0,0,640,480);}
 if(E.fl>.03){g.globalAlpha=1;g.fillStyle=`rgba(${ECH},${Math.min(.75,E.fl*.8)})`;g.fillRect(0,0,640,480);}
 g.globalAlpha=1;const bar=46*mEase(ecIn(t,4,30))*(1-up*.4);g.fillStyle='#000';g.fillRect(0,0,640,bar);g.fillRect(0,480-bar,640,bar);
 if(G.S.flags.eclSeen&&t>24&&t<T.gather)text('확인: 건너뛰기',624,14,{small:1,align:'right',color:'#77748a'});
 g.restore();}
