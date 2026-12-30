'use strict';
// ───── 4장에서 배우는 스킬 셋과, 이틀과 싸울 때 달려오는 친구들 ─────
const PAPER=.34; // 종이별 하나의 위력
function starsNow(){return Math.min(12,B?(B.star||0):0);}
const PAPERC=['#ffe27a','#ff9fb8','#9fdcff','#c8b0ff','#b8f0a0'];
// 접은 종이처럼 보이는 별: 안쪽에 접힌 선이 있다
function paperStar(x,y,r,c,a){g.save();g.translate(x,y);g.rotate(a);star(0,0,r+3,'#4a3a5a');star(0,0,r,c);g.strokeStyle='rgba(90,60,40,.4)';g.lineWidth=1.5;for(let i=0;i<5;i++){g.rotate(1.2566);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r*.9);g.stroke();}g.restore();}
async function throwStars(m,t0,mul){const n=Math.max(1,starsNow()),L={noTap:1,s:Array.from({length:n},(_,i)=>({i,t:-i*5,c:PAPERC[i%5],x0:m.x+60+Math.cos(i*2.4)*46,y0:m.y+10+Math.sin(i*2.4)*40})),t:0,update(){this.t++;},draw(){for(const q of this.s){const k=clamp((this.t-34+q.t)/16,0,1);if(k>=1)continue;const T=retarget(t0)||{x:505,y:200,e:{}},tx=T.x+Math.sin(q.i*3)*26,ty=T.y-(T.e.sheet?90:36)+Math.cos(q.i*2)*26,u=k*k,x=q.x0+(tx-q.x0)*u,y=q.y0+(ty-q.y0)*u-Math.sin(u*Math.PI)*60,s=clamp(this.t/14-q.i*.12,0,1);if(s<=0)continue;for(let j=1;j<4&&k>0;j++){g.globalAlpha=.3-j*.07;star(x-(tx-q.x0)*.03*j,y+6*j*(k<.5?1:-1),9,q.c);}g.globalAlpha=1;paperStar(x,y,13*s,q.c,this.t*.12+q.i);}}};
 layer(L);B.star=0;await wait(50);const base=Math.max(m.st.atk,m.st.mag);const kn=learned(m,retarget(t0),'paperstar');
 for(let i=0;i<n;i++){const t=retarget(t0);if(!t)break;const crit=Math.random()<m.st.crit;await damage(t,Math.max(1,Math.round(base*PAPER*DMG*mul*kn*(crit?1.5:1)*rand(.94,1.06))),crit?'#ffd866':PAPERC[i%5]);sfx('graze',1+i*.07);G.shake=2;await wait(5);}
 L.close();if(n>=12&&foes().length){sfx('secret');popup('열두 개 전부!',{x:m.x+60,y:m.y,e:{}},'#ffe27a');}}
{const a0=doAction,e0=enemyPhase,t0=turnStart,d0=battleDraw;
 doAction=async function(a){const m=a.m,s=a.c===1&&SKILLS[a.k];if(!s||!['paper','doze','hide'].includes(s.type))return a0(a);if(!foes().length)return;
  m.pose='cast';B.info=`${m.name}의 ${s.name}!`;sfx('magic');await wait(22);
  if(s.type==='paper'){m.pose='attack';await throwStars(m,a.t,1);}
  if(s.type==='doze'){B.buff.slow=true;B.buff.doze=1;sfx('spirit',.6);for(const q of B.party)if(q.hp>0)heal(q,Math.round(q.st.hp*.15));for(const f of foes())popup('쿨쿨...',{x:f.x,y:f.y-20,e:f.e},'#c8b8ff');await wait(30);}
  if(s.type==='hide'){B.buff.hide=1;B.pot=0;sfx('impact',.6);G.shake=8;for(const q of B.party)q.pose='guard';popup('쏙!',{x:150,y:120,e:{}},'#ffb347');await wait(24);}
  await wait(16);if(s.type!=='hide')m.pose='idle';B.info='';};
 enemyPhase=async function(){const mob=!B.foes.some(f=>f.e.boss);
  if(B.buff.doze&&mob&&!B.slept){B.slept=1;B.mode='dodge';await note('모두 쿨쿨 잠들었다! 이번 턴은 공격하지 않는다.\n(두 번째부터는 졸기만 한다.)');for(const q of B.party)if(q.pose==='guard')q.pose='idle';}else await e0();
  if(B.buff.hide&&alive().length&&foes().length){const d=B.party.find(q=>q.k==='dori');B.buff.hide=0;sfx('secret');G.shake=10;if(d&&d.hp>0){d.pose='attack';popup('까꿍!',{x:d.x+60,y:d.y+10,e:{}},'#ffb347');await wait(18);for(const f of foes()){fx('boom',f);await damage(f,Math.max(1,Math.round(d.st.atk*1.2*DMG+(B.pot||0)*6-f.e.def)),'#ffb347');}sfx('impact');await wait(26);d.pose='idle';}}};
 turnStart=async function(){await t0();if(G.S.flags.sk4h)B.star=Math.min(12,(B.star||0)+2);if(worn('muffler')&&B.turn>1)B.tp=Math.min(100,B.tp+10);if(B.foes[0].id==='itl'&&!B.foes[0].gone)await helper();};
 battleDraw=function(){d0();if(!B)return;if(B.buff&&B.buff.doze)for(const f of foes())for(let i=0;i<3;i++){const k=((G.t+i*30)%90)/90;g.globalAlpha=1-k;text('z',f.x+18+k*34+Math.sin(k*9)*5,f.y-(f.e.sheet?f.e.sheet[1]*f.e.sheet[3]*.8:70)-k*46,{color:'#d8c8ff',small:k<.4});g.globalAlpha=1;}
  if(B.buff&&B.buff.hide){for(const q of B.party){const X=q.x+40,Y=q.y+58;g.fillStyle='#2a2230';g.beginPath();g.ellipse(X,Y+8,44,30,0,0,7);g.fill();g.fillStyle='#574a5e';g.beginPath();g.ellipse(X,Y+2,44,28,0,0,7);g.fill();const o=Math.sin(G.t/9+q.x)*2;g.drawImage(IMG.lid,X-44,Y-44+o,88,60);}}
  if(G.S.flags.sk4h&&B.mode!=='act'&&starsNow()){const h=B.party.find(q=>q.k==='hero');if(h&&h.hp>0){for(let i=0;i<starsNow();i++){const a=G.t/50+i*6.283/starsNow();paperStar(h.x+40+Math.cos(a)*40,h.y+38+Math.sin(a)*15,5,PAPERC[i%5],a);}}}
  if(B.help4)B.help4.draw();};}
// ── 살려 준 친구들 ── [이야기 플래그, 그림, 이름, 대사, 하는 일]
const HELPERS=[['frog','frog','꿀꺽이','꿀꺽! 지나갈 때 인사해 준 거, 안 잊었다 개굴!','heal'],['tengu','tengu','붉은날개','바람은 갚을 줄 안다. 등 뒤는 맡겨라!','hit'],['boss','boss','쿵쿵이','이불 고마웠어! 나 요즘 엄청 잘 자!','weak'],['shade','shade','별그림자','매일 올려다봐 줬잖아. 이번엔 내가 볼 차례야.','tp'],['ink','ink','먹물이','기록해 두겠습니다. "친구를 도왔다." 처음 적는 말입니다.','weak'],['mung','mung','뭉치','외상은 싫지만, 이건 그냥 주는 거다. 공짜!','heal'],['gacha','gacha','꽝이','당첨 확률 100%! 오늘은 꽝 없음!','tp'],['scare','scare','허수','하나, 둘, 셋! 연습 많이 했다고!','hit'],['grinb','grinb','방글이','안 웃어도 돼! 나도 지금 안 웃고 있거든!','heal'],['cam','cam','찰칵이','이 장면은 꼭 남겨야겠어. 다 같이 나온 걸로!','weak'],['duo','mharu','비친 하루','비친 쪽도, 진짜야. 내가 아는 만큼은.','hit'],['jjaeng','jjaeng','쨍쨍이','눈 녹이는 건 내 전문이야! 살살 할게!','hit'],['miru','miru','미루','...졸리면 자도 된다며. 걔한테도 말해 줘.','heal'],['rainy','rainy','장마','우는 건 부끄러운 게 아니야. 내가 잘 알아.','tp'],['degul','degul','데굴이','나 이제 팔 있어! 손 잡아 줄 수 있어!','weak'],['seori','seori','서리','교대하러 왔다. 잠깐 쉬어라.','heal'],['tick','tick','똑딱이','일 분 정도는... 내가 벌어 줄게!','tp'],['blinky','blinky','깜빡별','한숨 자고 왔어! 나 지금 완전 반짝여!','hit'],['hid4','queen','눈의 여왕','야, 울보! 필통에서 다 봤어! 그만 울어!','weak']];
async function helper(){const F=G.S.flags,f=B.foes[0];if(B.turn<2)return;
 if(!B.hq){B.hq=HELPERS.filter(h=>F[h[0]]==='friend');const lost=HELPERS.filter(h=>F[h[0]]==='win');const early=B.hq.slice(0,-6),late=B.hq.slice(-6);B.hq=[...late.slice(0,2),...shuffled(early),...late.slice(2)];if(B.hq.length){sfx('secret');await note('얼어붙은 호수 저편에서, 발소리가 들린다.\n한 명이 아니다.');}if(lost.length){await note(`...달려오는 발소리 사이에, 빈자리가 ${lost.length}개 있다.\n${lost.slice(0,3).map(h=>h[2]).join(', ')}${lost.length>3?'...':''}의 자리다.`);await speech(f,'봐. 떠난 애들은, 안 와.');}}
 const h=B.hq.shift();if(!h)return;const[id,img,name,line,what]=h,e=ENEMIES[id]||{};B.help4={t:0,draw(){const k=mEase(clamp(this.t/22,0,1));this.t++;const x=-90+k*300,y=300;glow(x,y-60,90,'255,235,160',.45);if(e.sheet&&IMG[img])drawSheet({...e,img},x,y,Math.min(e.sheet[3],150/e.sheet[1]));else if(IMG[img])actor(img,3,(G.t/8|0)%4,x-40,y-84,5);}};
 sfx('whoosh',1.2);await wait(24);await note(`${name}: "${line}"`);
 if(what==='heal'){for(const q of B.party)heal(q,Math.round(q.st.hp*(q.hp>0?.3:.35)));}else if(what==='tp'){B.tp=Math.min(100,B.tp+45);sfx('power');popup('TP +45',{x:120,y:120,e:{}},'#ffb347');}else if(what==='weak'){f.weak=Math.max(.7,(f.weak||1)-.07);popup('공격력이 내려갔다',f,'#8f8bb0');addMercy(f,4);}else{fx('spark',f);await damage(f,Math.min(Math.max(0,f.hp-1),Math.round(f.max*.035)),'#ffe27a');}
 await wait(30);B.help4=null;}
