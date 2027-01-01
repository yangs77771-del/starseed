'use strict';
let B=null;
const alive=()=>B.party.filter(m=>m.hp>0),foes=()=>B.foes.filter(f=>!f.gone);
// ── 능력치 ──
const curWep=()=>G.S.flags.stolen?{id:'stick',q:50,enh:0}:G.S.weps[G.S.wep]||{id:'stick',q:50,enh:0};
const wepMul=w=>(.85+.3*w.q/100)*Math.pow(ENH_MUL,w.enh);
const wepAtk=w=>WEAPONS[w.id].atk*wepMul(w),wepMag=w=>WEAPONS[w.id].mag*wepMul(w);
// ── 일행 ── 순서대로: 하루, 루미, 도리
const NAME={hero:'하루',lumi:'루미',dori:'도리'},HPK={hero:'hp',lumi:'lhp',dori:'dhp'};
// solo: 3장에서 루미 혼자 다니는 동안
const solo=()=>!!G.S.flags.solo;
const crew=()=>solo()?['lumi']:typeof M!=='undefined'&&M&&M.id==='school'?['hero']:['hero',...(G.S.flags.lumi?['lumi']:[]),...(G.S.flags.dori?['dori']:[])];
// 하루의 모습: 고른 적이 없으면(옛 저장) 직업을 따라간다
const skinOf=S=>Object.hasOwn(JOBS,S.skin||'')?S.skin:S.job,heroImg=()=>JOBS[skinOf(G.S)].img;
const imgOf=k=>k==='hero'?heroImg():k;
// 장신구는 가진 것(gear) 중에서 칸(acc)에 찬 것만 효과가 있다. 방어는 제일 높은 것 하나만 친다
const worn=k=>G.S.acc.includes(k);
function gain(k){const S=G.S;S.gear[k]=1;if(S.acc.length<ACC_SLOTS&&!S.acc.includes(k))S.acc.push(k);}
function stats(k){const S=G.S,l=S.lv-1,c=Math.max(0,...S.acc.map(a=>GEAR[a].def||0)),H=worn('coat')?1.2:1,cr=worn('bell')?GEAR.bell.crit:0;
 if(k==='hero'){const j=JOBS[S.job],w=curWep(),W=WEAPONS[w.id];return{hp:Math.round((50+l*10)*j.hp*H),atk:(10+l*2.2)*j.atk+wepAtk(w),mag:(9+l*2.1)*j.mag+wepMag(w),def:2+l*.9+j.def+c,crit:(j.crit||.06)+(W.crit||0)+cr};}
 if(k==='dori')return{hp:Math.round((70+l*15)*H),atk:10+l*2.1,mag:5+l,def:6+l*1.35+c,crit:.05+cr};
 const b=worn('brooch')?8:0,F=S.flags;return{hp:Math.round((44+l*8)*H*(F.solo?LUMI3.hp:1)),atk:8+l*1.8+b,mag:(12+l*2.5+b+(F.staff?LUMI3.staff+(F.brokestaff?45:0):0))*(F.starlit?LUMI3.awake:1),def:1+l*.8+c,crit:.05+cr};}
function healAll(){for(const k in HPK)G.S[HPK[k]]=stats(k).hp;}
function healClamp(){for(const k in HPK)G.S[HPK[k]]=Math.min(G.S[HPK[k]],stats(k).hp);}
const AWK_UP=1.3,STORM=[0,12,30]; // 각성 배율, 달빛 난사 1200%와 최종 각성 3000% (강화와 직업에 상관없이 고정)
// 달빛 난무의 각성은 횟수가 아니라 히든보스 노히트로 얻는다. 꽝이면 달빛 난사, 다섯 모두면 최종 각성 (hid4, hid5는 4장과 5장에서 만들 자리)
const HIDDEN=['scare','gacha','miru','hid4','hid5'],moonMax=()=>G.S.moon||0,moonLv=()=>Math.min(G.S.moonUse??9,moonMax()),nhCount=()=>HIDDEN.filter(k=>(G.S.nh||{})[k]).length;
function giveMoon(n){const S=G.S,k='thousand';S.moon=Math.max(n,S.moon||0);delete S.moonUse;S.ranks[k]=Math.max(1,S.ranks[k]||0);if(!S.slots.includes(k)&&S.slots.length<MAX_SLOTS)S.slots.push(k);return skName(k);}
const awakeInfo=k=>k!=='thousand'?(awake(k)?`각성 완료! 위력 ${AWK_UP}배`:`각성까지 ${AWAKEN_USES-(G.S.uses[k]||0)}번 (전투에서 사용)`):moonMax()>1?'최종 각성 완료!':moonMax()?(legendLost()?'최종 각성: 전설은 이루어지지 않는다. 한 명이 곁에 없다.':`최종 각성: 다섯을 모두 살리고, 모두 노히트 (${nhCount()}/${HIDDEN.length})`):`각성: ${G.S.flags.gachaSeen||G.S.flags.gacha?'꽝이를':'2장 히든보스를'} 한 대도 안 맞고 이기기`;
// 전설의 조건: 다섯 모두 노히트, 그리고 아무도 쓰러뜨리지 않기 (이야기 플래그 이름이 보스 id와 같다)
const sparedAll=now=>HIDDEN.every(k=>G.S.flags[k]==='friend'||k===now&&G.lastSpared),legendLost=()=>HIDDEN.some(k=>G.S.flags[k]==='win');
async function noHitWin(){const S=G.S,id=B.foes[0].id;if(B.hits||B.cheat||!HIDDEN.includes(id))return;const first=!(S.nh||{})[id],was=moonMax();S.nh={...S.nh,[id]:1};if(first){sfx('secret');G.flash=.8;await note(`노히트! ${B.foes[0].name}에게 한 대도 맞지 않았다!\n히든보스 노히트 기록: ${nhCount()}/${HIDDEN.length}`);}
 const n=nhCount()===HIDDEN.length&&sparedAll(G.rematch?'':id)?2:S.nh.gacha?1:0;if(n<=was)return;const nm=giveMoon(n);sfx('power');G.flash=1;G.shake=10;await note(n>1?`달이 완전히 가려졌다...\n최종 각성! "${nm}" 스킬을 얻었다!`:`달빛 난무가 각성해 "${nm}"가 되었다!\n스무 번 베고, 마지막에 한꺼번에 터진다!`);if(!S.slots.includes('thousand'))await note('스킬 칸이 꽉 찼다. 메뉴의 "스킬"에서 바꿔 끼우자.');}
const skDesc=k=>k==='thousand'&&awake(k)?(moonLv()>1?'이겨 온 다섯의 힘으로 달을 가리고, 세상째 가른다.':'스무 번 스쳐 베고, 고요해진 뒤 단숨에 가른다.'):SKILLS[k].desc;
// 각성한 달빛 난무는 ◀ ▶로 모습을 고른다 (0 달빛 난무, 1 달빛 난사, 2 개기월식). 얻은 단계(moon)는 그대로, 고른 것(moonUse)만 바뀐다
function moonTurn(d){const n=moonMax()+1;G.S.moonUse=(moonLv()+d+n)%n;sfx('move',1+moonLv()*.2);}
const pickForm=()=>layer({tapAt(a,b){if(b<370)return;if(a<200)hit.left=true;else if(a>440)hit.right=true;else hit.ok=true;},update(){if(hit.left)moonTurn(-1);else if(hit.right)moonTurn(1);else if(hit.ok){sfx('ok');this.close(1);}else if(hit.no){sfx('cancel');this.close(-1);}},
 draw(){const u=Math.sin(G.t/8)*4,k='thousand',n=moonMax()+1;text('◀',150-u,388,{color:'#ffb347'});text('▶',474+u,388,{color:'#ffb347'});text(skName(k),320,384,{align:'center',color:['#fff','#ff9fd0','#ffd866'][moonLv()]});for(let i=0;i<n;i++){g.fillStyle=i===moonLv()?'#ffd866':'#4b4570';g.fillRect(320-n*9+i*18+4,416,10,5);}text(skDesc(k),34,434,{small:1,color:'#b9b5d8'});text(skEffect(k),34,456,{small:1,color:'#ffd866'});}});
// 독 한 번: 레벨과 하루의 공격력이나 마력으로 자란다
const poisonHit=()=>{const h=B&&B.party.find(m=>m.k==='hero'),s=h?h.st:stats('hero');return Math.round(6+G.S.lv*2.5+.4*Math.max(s.atk,s.mag));};
const ALLY={lumi:1,dori:1,star4:1}; // 동료 스킬은 강화와 각성이 없다
const rankMul=k=>SKILLS[k].job==='weapon'?1+.04*curWep().enh:(1+.25*((G.S.ranks[k]||1)-1))*(awake(k)?AWK_UP:1);
const awake=k=>k==='thousand'?moonLv()>0:(G.S.uses[k]||0)>=AWAKEN_USES&&!ALLY[SKILLS[k].job];
// 실제 피해 계산에 쓰는 배율 (강화 단계, 각성, 내 직업 스킬 +15%)
const DMG=1.6,skMul=k=>ALLY[SKILLS[k].job]?1:rankMul(k)*(SKILLS[k].job===G.S.job&&SKILLS[k].job!=='novice'?1.15:1);
// 설명에 보이는 효과. 피해 계산과 같은 숫자를 쓴다
function skEffect(k){const s=SKILLS[k],m=skMul(k),p=v=>Math.round(v*100)+'%',o=[];
 if(k==='thousand'&&awake(k))o.push(`공격력의 ${p(STORM[moonLv()])} 한 번에`);else if(s.type==='phys'||s.type==='mag')o.push(`${s.type==='mag'?'마력':'공격력'}의 ${p(s.pow*DMG*m)}${s.hits?' x '+s.hits+'번':''}`);
 if(s.type==='heal')o.push(`최대 체력의 ${p(s.pow*m)} 회복`);if(s.type==='mercy')o.push(`마음 +${s.pow}%, 보스 +9%`);
 if(s.type==='paper')o.push(`별 하나에 ${p(PAPER*DMG)}, 최대 12개`);if(s.type==='hide')o.push('막은 피해의 6배 + 공격력의 '+p(1.2*DMG));
 if(s.poison)o.push(`독 ${poisonHit()} x ${s.poison}턴`);if(s.top)o.push('되갚기 최대 +'+p(s.top));o.push(`TP ${skillTp(k)}% 소모`);return'('+o.join(', ')+')';}
const skName=k=>k==='thousand'&&moonLv()>1?SKILLS[k].lastName:awake(k)?SKILLS[k].awkName||'각성 '+SKILLS[k].name:SKILLS[k].name;
const heroSkills=()=>[...(WEAPONS[curWep().id].skill?[WEAPONS[curWep().id].skill]:[]),...(G.S.flags.sk4h?['paperstar']:[]),...G.S.slots];
const skillTp=(k)=>{const s=SKILLS[k];return s.job===G.S.job&&s.job!=='novice'?Math.round(s.tp*.85):s.tp;};
const allySkills=j=>Object.keys(SKILLS).filter(k=>{const s=SKILLS[k],F=G.S.flags;return s.job===j&&s.lv<=G.S.lv&&(!s.need||F[s.need])&&(!s.until||!F[s.until])&&!(F.solo&&k==='prayer');});
// ── 전투 시작부터 끝까지 ──
// 전투 전 상태로 되돌린다. flags는 이야기 코드가 들고 있으므로 같은 객체를 유지해야 한다
function restore(S,json){const n=JSON.parse(json),f=S.flags;for(const k in f)delete f[k];Object.assign(f,n.flags);n.flags=f;Object.assign(S,n);}
const tryKey=id=>id==='scare'?'scareTry':ENEMIES[id].help||ENEMIES[id].roul?'try_'+id:null;
// 여러 번 진 보스는 조용히 약해진다: [기준 횟수, 공격 배율, 체력 배율]
const easeFor=id=>{if(id==='scare')return easeOf(G.S);const n=G.S.flags[tryKey(id)]||0;return(ENEMIES[id].roul?EASE2:HIDDEN.includes(id)?HIDE:HELP).find(q=>n>=q[0])||[0,1,1];};
const jong=w=>(w.charCodeAt(w.length-1)-44032)%28>0; // 받침이 있는가
async function startBattle(ids,o={}){const S=G.S,back=BGM.name;
 for(;;){const before=JSON.stringify(S);const go=runBattle(ids);if(B&&o.pay)B.opt.pay=o.pay;const r=await go;
  if(r==='win'){B=null;G.scene='world';setScene('world');G.fade=1;bgm(back);await fadeTo(0);return'win';}
  const lost=()=>{const k=tryKey(ids[0]);if(k){S.flags[k]=(S.flags[k]||0)+1;save();}}; // 진 횟수는 되돌리지 않는다
  if(o.canLose){restore(S,before);lost();B=null;setScene('world');G.fade=1;bgm(back);await fadeTo(0);return'lose';}
  // 졌을 때
  bgm(null);sfx('lose');const diedTo=B&&B.lastPat;const retry=await gameOver();restore(S,before);healAll();lost();if(ENEMIES[ids[0]].show&&diedTo)S.flags.diedTo=diedTo;
  if(!retry){B=null;solo()?enterMap('under',16,19,0):enterMap('village',12,13,0);setScene('world');G.fade=1;await fadeTo(0);return'lose';}}}
// 잡몹, 중간 보스, 최종 보스: 만나기로 한 레벨보다 내가 높으면 그만큼 같이 세진다 (히든보스와 쿵쿵이는 자기 scale을 쓴다)
// 체력은 내 공격력이 자란 만큼, 공격력은 내 체력과 방어력이 자란 만큼. 낮을 때는 그대로
const BASELV={slime:1,bat:2,mushroom:3,snake:4,lantern:5,lizard:6,spirit:8,eye:9,skull:10,frog:4,lumi:5,tengu:9,shade:13,kappa:14,flutter:14,maskcoon:15,mouse:15,octo:16,owl:18,debt:18,scale:15,dori:16,ink:18,mung:19,gmung:20,drop:20,fog:20,grin:21,haha:21,flashb:22,film:22,grinb:22,cam:23,minnow:22,axo:23,wetlamp:23,shellin:24,mharu:24,mdori:24,jjaeng:25,rainy:27,flurry:27,slush:27,icebug:28,mole:28,sowl:29,frostw:29,cog:30,coldfire:30,nightcap:31,degul:28,seori:29,tick:31,blinky:32,itl:33};
function levelUp(id,e){const b=BASELV[id],l=G.S.lv;if(!b||l<=b)return e;const A=n=>14+2.2*(n-1),H=n=>50+10*(n-1),D=n=>1+.45*(n-1),r=A(l)/A(b);return{...e,hp:Math.round(e.hp*Math.pow(r,.9)),atk:Math.round(Math.max(e.atk,(e.atk-D(b))*Math.pow(H(l)/H(b),.8)+D(l))),exp:Math.round(e.exp*Math.sqrt(r))};}
const BOSSUP=[1.2,1.1]; // 모든 보스의 체력과 공격력에 곱한다
// 보스마다 따로 더 곱한다 [체력, 공격]. 처음 하는 사람을 흉내 낸 시험으로 중간 보스 1~3번, 최종 보스 1~5번, 숨은 보스 5~20번 안에 깨지게 맞췄다
const BOSSX={tengu:[1.1,1.15],shade:[1.55,1.85],scale:[1.15,1.25],dori:[1.5,1.4],ink:[1.15,1.3],mung:[1.1,1.2],gmung:[1.25,1.35],mharu:[1,.9],mdori:[1,.9],jjaeng:[.92,.87],grinb:[1.1,1.15],cam:[1.15,1.25],rainy:[1.25,1.4],degul:[1.3,1.5],seori:[1.1,1.2],tick:[1.12,1.3],blinky:[1.25,1.5],itl:[1.4,1.8],gacha:[1.05,1.05],miru:[1.05,1.05],hid4:[1.25,1.35]};
async function runBattle(ids){const S=G.S;G.lastSpared=false;
 const cs=crew(),PX=cs.length>2?[92,30,78]:[70,40],PY=cs.length>2?[26,122,222]:cs.length<2?[125]:[70,180];
 const mk=(k,i)=>({k,name:NAME[k],hp:Math.max(1,S[HPK[k]]),st:stats(k),x:PX[i],y:PY[i],pose:'idle',t:0,shake:0});
 B={party:cs.map(mk),opt:{},foes:[],hits:0,lampT:0,echo:0,saves:worn('lantern')?GEAR.lantern.save:0,tp:Math.max(0,...S.acc.map(a=>GEAR[a].tp||0)),turn:0,fx:[],pops:[],bullets:[],mode:'menu',info:'',buff:{},dim:0,menu:null,cur:null,tgt:null,took:{}};
 ids.forEach((id,i)=>{let e=ENEMIES[id];if(e.scale||e.help){const n=e.scale?Math.max(0,S.lv-e.scale):0,w=e.grow||[.07,0,.03],z=easeFor(id);e={...e,hp:Math.round(e.hp*(1+n*w[0]+n*n*w[1])*(G.rematch?(e.re||[1.2])[0]:1)*(id==='scare'&&S.flags.dori?1.3:1)*z[2]),atk:Math.round(e.atk*(1+n*w[2])*(G.rematch?(e.re||[0,1.45])[1]:1)*z[1]),ease:z[1],exp:G.rematch?200:e.exp,gold:G.rematch?0:e.gold};}if(!e.scale)e=levelUp(id,e);if(e.boss&&!e.pct&&!e.tutor){const x=BOSSX[id]||[1,1];e={...e,hp:Math.round(e.hp*BOSSUP[0]*x[0]),atk:Math.round(e.atk*BOSSUP[1]*x[1])};}B.foes.push({id,e,name:e.name+(ids.filter(q=>q===id).length>1?' '+'가나다'[ids.slice(0,i).filter(q=>q===id).length]:''),hp:e.hp,max:e.hp,mercy:0,poison:0,x:e.boss&&ids.length<2?505:ids.length>2?[450,550,470][i]:ids.length>1?(i?540:455):505,y:e.boss&&ids.length<2?(e.sheet?295:235):ids.length>2?[135,205,290][i]:ids.length>1?(i?265:165):220,used:{},mood:-1,shake:0,alpha:1,say:''});});
 setScene('battle');bgm({frog:'lumi',lumi:'lumi',tengu:'boss',boss:'boss',shade:'final',scare:'hidden1',scale:'boss',dori:'lumi',ink:'boss',mung:'boss',gmung:'final2',gacha:'kkwang1',mharu:'mirror',jjaeng:'sunny',grinb:'boss',cam:'boss',rainy:'rainy',miru:'final',degul:'boss',seori:'boss',tick:'boss',blinky:'boss',itl:'itl',hid4:'queen',hwa:'guild'}[ids[0]]||'battle');G.fade=1;fadeTo(0,14);
 const nm=B.foes.map(f=>f.e.name);{const last=nm[nm.length-1],j=(last.charCodeAt(last.length-1)-44032)%28?'이':'가';await note((ids.length>1&&new Set(nm).size===1?nm[0]+' 무리가':[...new Set(nm)].join(', ')+j)+' 나타났다!');}
 {const L={scare:EASE,gacha:EASE2}[ids[0]],z=L&&L.find(q=>q[3]&&q[0]===S.flags[tryKey(ids[0])]);if(z)await note(`${ENEMIES[ids[0]].name}: "${z[3]}"`);}
 if(G.war&&ids[0]==='hwa')B.war=G.war;
 while(true){if(B.war&&await warTop())return'war';B.turn++;B.buff={};for(const f of B.foes)f.lastAct=null; // '연달아'는 같은 턴 안에서만 따진다
  for(const f of foes())if(f.e.moods){let n;do n=Math.random()*f.e.moods.length|0;while(n===f.mood);f.mood=n;f.say=pick(f.e.moods[n].say);}
  if(foes()[0].e.roul)await roulette();if(foes()[0].e.tutor)await coach(foes()[0]);
  await turnStart();await commandPhase();if(B.lampT>0)B.lampT--;if(await finishCheck())return endWin();
  if(B.war)await warMid();await enemyPhase();if(B.war)await warAfter();if(!alive().length){await wait(30);return'lose';}
  if(await finishCheck())return endWin();}}
// 루미의 힘: 턴마다 차는 TP와 별등의 회복
async function turnStart(){const F=G.S.flags,m=B.party.find(q=>q.k==='lumi');if(!m||m.hp<=0)return;if(B.turn>1)B.tp=Math.min(100,B.tp+(F.solo?LUMI3.tp:0)+(F.staff?LUMI3.staffTp:0));if(B.lampT>0){heal(m,Math.round(m.st.hp*LUMI3.lampHeal));await wait(20);}}
// 튜토리얼: 스승이 턴마다 한 가지씩 가르친다. 추천 명령에 커서를 미리 올려 둔다
async function coach(f){const h=B.party[0],T=B.coach=B.coach||{},tell=async(...a)=>{for(const s of a)await note('스승: "'+s+'"');};
 if(f.mercy>=100&&!T.spare){T.spare=1;h.last=2;return tell('마음이 100%구나! "대화"에서 "친구가 되기"를 고르면 싸움이 끝난다.','웬만하면 살려 주거라. 살려 줘도 경험치와 골드, 전리품은 그대로 다 받는단다!');}
 if(f.hp<f.max*.45&&f.mercy<100&&!T.low){T.low=1;h.last=2;return tell('잠깐! 이러다 쓰러지겠다. 쓰러뜨려도 되지만, 말로 풀 수도 있단다.','웬만하면 살려 주거라. 살려 줘도 경험치는 그대로니까!');}
 if(!T.atk){T.atk=1;h.last=0;return tell('먼저 "공격"이다. 막대가 노란 칸에 왔을 때 확인(Z)을 눌러라!','공격한 다음에는 상대 차례다. 방향키로 움직여서 피하면 된다.');}
 if(!T.talk){T.talk=1;h.last=2;return tell('잘했다! 이번엔 "대화"다. 말을 잘 걸면 상대의 "마음"이 열린다.','같은 말만 반복하면 안 통한다. 여러 가지를 해 보거라.');}
 if(!T.tp){T.tp=1;h.last=2;return tell('왼쪽 아래 TP는 공격하거나, 방어하거나, 아슬아슬하게 피하면 찬다.','TP가 모이면 "스킬"을 쓸 수 있다. 자, 마음을 100%까지 열어 보거라.');}}
// 꽝이의 룰렛: 이번 턴의 규칙을 정하고 미리 보여 준다
// 체력이 절반 아래거나 마음이 반 넘게 열리면 룰렛을 두 번 돌린다 (꽝 칸은 사라진다)
const ruled=k=>B.rule===k||B.rule2===k;
async function roulette(){const f=foes()[0],two=f.hp<f.max/2||f.mercy>=50,ks=two?['x2','rev','seal']:['x2','rev','seal','none'];
 if(two&&!B.two){B.two=1;sfx('impact',1.3);G.shake=14;G.flash=1;await note('꽝이: "이럴 확률은 0%였는데?! 확률 조작 모드!!"\n이제부터 룰렛이 두 번 돌아간다!');}
 const r=B.nextRule||pick(two?ks:['x2','x2','rev','rev','seal','seal','none']),r2=two?pick(ks.filter(k=>k!==r)):null,rs=r2?[r,r2]:[r];let n=0;sfx('move');
 await layer({update(){n++;if(n<44&&n%6===0)sfx('move',1+n/60);if(n===46)sfx(r==='none'?'fail':'power');if(n>46&&hit.ok||n>120)this.close();},draw(){rs.forEach((q,j)=>{const R=RULES[n<46?ks[((n/6|0)+j)%ks.length]:q],y=(r2?36:96)+j*122;box(170,y,300,112);text(R.name,320,y+16,{align:'center',size:36,color:R.color});if(n>=46)wrap(R.desc,270,1).forEach((l,i)=>text(l,320,y+60+i*22,{align:'center',small:1}));});}});B.rule=r;B.rule2=r2;}
async function finishCheck(){return !foes().length;}
const note=(s)=>{B.info='';const ls=wrap(s,580);let n=0;return layer({update(){n+=1.4;const len=ls.join('').length;if((hit.ok||hit.no)&&n>4){if(n<len)n=len;else this.close();}else if(held.no&&n>len+4)this.close();},draw(){let c=n|0,y=386;for(const l of ls){text(l.slice(0,Math.max(0,c)),34,y);c-=l.length;y+=29;}if(n>=ls.join('').length&&G.t%40<26)text('▼',598,440,{color:'#ffd866'});}});};
// 전투용 목록 (아래 칸, 두 줄)
function bmenu(opts,o={}){let i=o.start||0;return layer({tapAt(a,b){const k=(Math.max(0,(i>>1)-1)+Math.floor((b-380)/29))*2+(a>=325?1:0);if(b<380||b>438||k>=opts.length)return;if(k===i)hit.ok=true;else{i=k;sfx('move');}},update(){const p=i,n=opts.length;if(hit.left||hit.right)i=(i^1)<n?i^1:i;if(hit.down&&i+2<n)i+=2;if(hit.up&&i>1)i-=2;if(p!==i)sfx('move');B.tgt=o.targets?o.targets[i]:null;
   if(hit.ok){if(opts[i].off)sfx('cancel');else{sfx('ok');B.tgt=null;this.close(i);}}else if(hit.no){sfx('cancel');B.tgt=null;this.close(-1);}},
  draw(){const top=Math.max(0,(i>>1)-1);for(let k=top*2;k<Math.min(opts.length,top*2+4);k++){const q=opts[k],x=k%2?330:34,y=382+((k>>1)-top)*29,c=q.off?'#6b6880':q.color||(i===k?'#ffd866':'#fff');if(i===k)text('▶',x,y+2,{small:1,color:'#ffd866'});text(q.label,x+24,y,{color:c});if(q.right)text(q.right,x+276,y+3,{small:1,align:'right',color:c});}
   const d=opts[i].desc;if(d){const l=d.split('\n');l.forEach((s,n)=>text(s,34,l.length>1?437+n*21:446,{small:1,color:n?'#ffd866':'#b9b5d8'}));}}});}
const CMDS=[['공격','타이밍에 맞춰 공격한다. (공격력의 88~190%, 완벽 240%)'],['스킬','TP를 써서 스킬을 쓴다.'],['대화','말을 걸어 마음을 연다.'],['아이템','아이템을 사용한다.'],['방어','피해를 줄이고 TP +16.']];
function pickCmd(m){let i=m.last||0;return layer({tapAt(a,b){const k=Math.floor((a-18)/121);if(b<370||b>426||k<0||k>4)return;if(k===i)hit.ok=true;else{i=k;sfx('move');}},update(){const p=i;if(hit.left)i=(i+4)%5;if(hit.right)i=(i+1)%5;if(p!==i)sfx('move');if(hit.ok){sfx('ok');m.last=i;this.close(i);}else if(hit.no){sfx('cancel');this.close(-1);}},
 draw(){for(let k=0;k<5;k++){const x=22+k*121,on=k===i;g.fillStyle=on?'#ffb347':'#4b4570';g.fillRect(x,378,112,40);g.fillStyle='#07060d';g.fillRect(x+3,381,106,34);text(CMDS[k][0],x+56,386,{align:'center',color:on?'#ffd866':'#fff'});if(B.ink&&B.ink.includes(k)){g.fillStyle='#3a2a6a';for(let q=0;q<7;q++){g.beginPath();g.arc(x+18+q*13,398+Math.sin(q*2.3+k)*7,13+q%3*3,0,7);g.fill();}g.fillStyle='#9a7ae0';g.fillRect(x+30,390,6,4);}}text(B.ink&&B.ink.includes(i)?'먹물에 가려서 안 보인다! (공격, 스킬, 대화, 아이템, 방어 순서)':CMDS[i][1],34,436,{small:1,color:'#b9b5d8'});}});}
async function pickFoe(){const f=foes();const i=await bmenu(f.map(q=>({label:q.name,right:B.war?'열기 '+B.war.heat:q.mercy>=100?'친구 가능':q.mercy+'%',color:q.mercy>=100?'#ffe27a':null,desc:B.war?'체력이 줄지 않는다. 준 피해가 길드 점수가 된다!':`체력 ${Math.ceil(q.hp)}/${q.max}   마음 ${q.mercy}%`})),{targets:f});return i<0?null:f[i];}
async function pickAlly(need){if(B.party.length<2)return B.party[0];const i=await bmenu(B.party.map(m=>({label:m.name,right:`${Math.ceil(m.hp)}/${m.st.hp}`,color:m.hp>0?null:'#ff8a8a'})),{targets:B.party,start:need==='revive'?Math.max(0,B.party.findIndex(m=>m.hp<=0)):0});return i<0?null:B.party[i];}
async function commandPhase(){const plan=[];let ms=alive();B.mode='menu';
 for(let i=0;i<ms.length;){const m=ms[i];B.cur=m;m.pose='idle';const c=await pickCmd(m);
  if(c<0){if(i>0){i--;const p=plan.pop();B.tp=p.tp0;if(p.item)G.S.items[p.item]++;ms[i].pose='idle';}continue;}
  const a={m,c,tp0:B.tp};
  if(c===0){a.t=await pickFoe();if(!a.t)continue;}
  if(c===1){const ks=m.k==='hero'?heroSkills():allySkills(m.k);if(!ks.length){await note('장착한 스킬이 없다. 메뉴(C)의 스킬에서 장착하자.');continue;}
   const j=await bmenu(ks.map(k=>({label:skName(k),color:SKILLS[k].job==='weapon'?'#9fe0ff':null,right:'TP '+skillTp(k)+'%',off:skillTp(k)>B.tp,desc:skDesc(k)+'\n'+skEffect(k)})));if(j<0)continue;a.k=ks[j];const s=SKILLS[a.k];if(a.k==='thousand'&&moonMax()&&await pickForm()<0)continue;
   if(s.target==='enemy'){a.t=await pickFoe();if(!a.t)continue;}if(s.target==='ally'){a.t=await pickAlly();if(!a.t)continue;}B.tp-=skillTp(a.k);}
  if(c===2){a.t=await pickFoe();if(!a.t)continue;const L=[{label:'살펴보기'},...(a.t.mercy>=100?[{label:'친구가 되기',color:'#ffe27a',desc:'싸움을 끝내고 친구가 된다!'}]:[]),...a.t.e.acts.map(q=>({label:q.name}))];const j=await bmenu(L);if(j<0)continue;a.act=L[j].label;}
  if(c===3){const ks=Object.keys(ITEMS).filter(k=>G.S.items[k]>0&&!ITEMS[k].ward);if(!ks.length){await note('가방에 쓸 만한 것이 없다.');continue;}const j=await bmenu(ks.map(k=>({label:ITEMS[k].name,right:'x'+G.S.items[k],off:!!ITEMS[k].max&&(B.lim&&B.lim[k]||0)+plan.filter(q=>q.item===k).length>=ITEMS[k].max,desc:ITEMS[k].desc})));if(j<0)continue;a.item=ks[j];
   if(!ITEMS[a.item].tp&&!ITEMS[a.item].party){a.t=await pickAlly(ITEMS[a.item].revive?'revive':'');if(!a.t)continue;}G.S.items[a.item]--;}
  if(c===4){B.tp=Math.min(100,B.tp+16);m.pose='guard';}
  plan.push(a);i++;}
 B.cur=null;B.mode='act';for(const a of plan)if(a.c!==0&&a.c!==4)await doAction(a);
 const atk=plan.filter(a=>a.c===0&&foes().length);if(atk.length)await attackPhase(atk);
 for(const f of foes())if(f.poison>0){f.poison--;await damage(f,poisonHit(),'#c58bff');await wait(18);}
 await wait(12);}
// 허수는 바로 전 턴에 쓴 스킬을 또 쓰면 외워서 절반만 맞는다 (기본 공격은 안 외운다)
function learned(m,t,key){if(!t.e.learn)return 1;const L=t.known=t.known||{},p=L[m.k],same=!!p&&p.key===key&&B.turn-p.turn<=1;L[m.k]={key,turn:B.turn};if(same)popup('외웠다!',{x:t.x,y:t.y-30,e:t.e},'#8f8bb0');return same?.5:1;}
const retarget=t=>t&&!t.gone?t:foes()[0];
async function doAction(a){const m=a.m;
 if(a.c===1){const s=SKILLS[a.k];let mul=skMul(a.k)*(a.half||1);if(!foes().length)return;
  m.pose='cast';B.info=`${m.name}의 ${skName(a.k)}!`;if(m.k==='hero'&&s.job!=='weapon'){const u=G.S.uses;u[a.k]=(u[a.k]||0)+1;if(u[a.k]===AWAKEN_USES&&a.k!=='thousand')B.awk=a.k;}sfx(s.type==='phys'?'power':'magic');await wait(26);
  let jp=1,plus=0;if(s.jackpot){jp=pick([.5,1,1,1.5,1.5,2]);await layer({t:0,update(){if(++this.t%5===0&&this.t<34)sfx('move',1.4);if(this.t===36)sfx(jp>=2?'secret':jp<1?'fail':'power');if(this.t>58)this.close();},draw(){const v=this.t<36?[.5,1,1.5,2][(this.t/4|0)%4]:jp;text('x'+v,320,120,{align:'center',size:48,color:v>=2?'#ffe27a':v<1?'#8f8bb0':'#fff'});}});}
  if(s.revenge){const top=m.st.atk*s.top,raw=(B.took[m.k]||0)*s.revenge;plus=Math.round(Math.min(top,raw));if(plus)popup('되갚기 +'+plus+(raw>=top?' 최대!':''),{x:m.x+60,y:m.y+30,e:{}},'#ffb347');}
  const lit=m.k==='lumi'&&s.type==='mag'&&!B.solo,again=lit&&B.echo;if(lit){B.echo=0;if(B.lampT>0)mul*=LUMI3.lampMag;}
  if(s.type==='phys'||s.type==='mag'){const ts=s.target==='all'?foes():[retarget(a.t)];m.pose='attack';if(s.show)await SHOWS[s.show](m,ts);const kn=new Map(ts.map(t=>[t,learned(m,t,a.k)]));const storm=a.k==='thousand'&&awake(a.k);if(a.k==='thousand')await(moonLv()>1?eclShow:moonOpen)(m,ts[0]);
   if(storm){const t=ts[0];if(B.moon)await moonStorm(t);let v=0,cr=0;for(let h=0;h<s.hits;h++){const crit=Math.random()<m.st.crit;cr+=crit;v+=Math.max(1,(m.st.atk*STORM[moonLv()]/s.hits*mul/skMul(a.k))*kn.get(t)*(crit?1.5:1)*rand(.95,1.05)-t.e.def);}await damage(t,Math.round(v),cr?'#ffd866':'#fff');await wait(26);} // 여섯 번 몫을 한꺼번에
   else for(let h=0;h<(s.hits||1);h++){m.sw=14;for(const t of ts){if(t.gone)continue;const crit=s.type==='phys'&&Math.random()<m.st.crit;B.moon?await moonCut(t,h):fx(s.fx,t);await damage(t,Math.max(1,Math.round((m.st[s.type==='mag'?'mag':'atk']*s.pow*DMG*mul*jp*kn.get(t)*(crit?1.5:1)+plus)*rand(.95,1.05)-(s.pierce?0:t.e.def))),crit?'#ffd866':'#fff');if(s.poison&&!t.gone){t.poison=s.poison;}}await wait(s.hits?B.moon?9:14:4);}if(B.moon)await moonEnd(m);if(s.slow)B.buff.slow=true;}
  // 허수는 회복을 한 사람과 받은 사람을 따로 외운다: 둘 중 하나라도 두 턴 안에 또 나오면 절반
  if(s.type==='heal'){const ts=s.target==='party'?B.party:[a.t],sf=foes().find(f=>f.e.learn),K=B.healMem=B.healMem||{by:{},to:{}},near=v=>v!=null&&B.turn-v<=2,by=near(K.by[m.k]);let weak=0;
   for(const t of ts){const w=sf&&(by||near(K.to[t.k]));if(w)weak=1;heal(t,Math.round(t.st.hp*s.pow*mul*(w?.5:1)*(t.hp<=0&&s.down||1)));K.to[t.k]=B.turn;}K.by[m.k]=B.turn;
   if(weak){popup('회복도 외웠다!',{x:sf.x,y:sf.y-30,e:sf.e},'#8f8bb0');if(!B.healTip){B.healTip=1;await wait(30);await note('허수는 회복한 사람도, 받은 사람도 외운다!\n두 턴 안에 또 나오면 효과가 절반이 된다.');}}}
  if(s.type==='buff'){B.buff[s.buff]=mul;sfx('power');if(s.buff==='lampOn'){B.lampT=4;popup('별등!',{x:m.x+50,y:m.y+30,e:{}},'#ffe27a');}if(s.buff==='echoOn'){B.echo=1;popup('거울 빛!',{x:m.x+50,y:m.y+30,e:{}},'#9fdcff');}}
  if(s.type==='steal'){const t=retarget(a.t),e=t.e;m.pose='attack';sfx('whoosh');await wait(10);if(e.drop&&!t.loot){t.loot=1;G.S.mats[e.drop]=(G.S.mats[e.drop]||0)+1;sfx('coin');await note(`도리가 ${MATS[e.drop]}을(를) 슬쩍했다!`.replace('을(를)',jong(MATS[e.drop])?'을':'를'));}
   else if(!t.weak&&Math.random()<.6){t.weak=.85;popup('공격력 -15%',t,'#8f8bb0');sfx('fail');await note(`도리가 ${t.name}의 "자신감"을 훔쳤다!\n${t.name}의 공격력이 떨어졌다.`);}else{const n=pick([15,20,30]);if(t.weak){await note('더 훔칠 것이 없다. 도리가 머쓱하게 웃는다.');}else await note('"앗, 들켰다!" 도리가 재빨리 손을 뺐다.');}}
  if(s.type==='mercy'){const t=retarget(a.t);addMercy(t,fade(t,'lull',t.e.boss?9:s.pow));}
  await wait(again?16:38);m.pose='idle';B.info='';if(again&&foes().length)await doAction({...a,half:LUMI3.echo});}
 if(a.c===2){if(!foes().length)return;const t=retarget(a.t),e=t.e;
  if(a.act==='살펴보기')await note(`${t.name}  공격 ${e.atk}  방어 ${e.def}\n${e.look}`);
  else if(a.act==='친구가 되기'){m.pose='cast';sfx('secret');t.friend=true;t.gone=true;popup('친구!',t,'#ffe27a');for(let i=0;i<24;i++){t.alpha=1-i/24;await wait(1);}G.S.friends++;G.lastSpared=true;B.exp=(B.exp||0)+e.exp;B.gold=(B.gold||0)+e.gold;await note(`${t.name}와(과) 친구가 되었다!`.replace('와(과)',(t.name.charCodeAt(t.name.length-1)-44032)%28?'과':'와'));m.pose='idle';}
  else{const q=e.acts.find(q=>q.name===a.act)||e.acts[0];m.pose='cast';await note(q.text.replace(/^하루는/,m.name+'는').replace(/^하루가/,m.name+'가'));if(q.heat){warHeat(q.heat);m.pose='idle';await wait(30);return;}let v=q.mercy;const twice=t.lastAct===q.name;t.lastAct=q.name;if(twice){v=-3;await note('같은 행동을 연달아 하자 분위기가 어색해졌다...');}else if(t.e.moods){if(t.e.moods[t.mood].right!==q.name){v=-4;await note('하지만 지금 기분에는 맞지 않는 것 같다.\n적의 말을 잘 들어 보자.');}t.acted=true;}else v=v>0?fade(t,q.name,v):v;if(v>0&&B.rule==='none'){v+=4;popup('꽝 덕분에 +4%',{x:t.x,y:t.y-30,e:t.e},'#b9b5d8');}if(v)addMercy(t,v);m.pose='idle';await wait(30);}}
 if(a.c===3){const it=ITEMS[a.item],lim=B.lim=B.lim||{};lim[a.item]=(lim[a.item]||0)+1;const th=foes().find(f=>f.e.eats);m.pose='cast';B.info=`${m.name}: ${it.name}!`;await wait(16);
  if(th&&(it.heal||it.tp)){m.pose='idle';sfx('whoosh');await note('허수: "난 속이 비었으니까... 내가 먹어야겠네!"\n허수가 '+it.name+((it.name.charCodeAt(it.name.length-1)-44032)%28?'을':'를')+' 낚아채 먹어 버렸다!');const v=Math.round(th.max*.13);th.hp=Math.min(th.max,th.hp+v);popup('+'+v,th,'#7dff9a');sfx('heal');await wait(30);addMercy(th,-15);await wait(30);return;}
  if(it.party){for(const q of B.party)if(q.hp>0)heal(q,it.heal);}else if(it.heal)heal(a.t,it.heal);if(it.tp){B.tp=Math.min(100,B.tp+it.tp);sfx('power');}if(it.revive){const q=a.t;if(q.hp>0)heal(q,Math.round(q.st.hp*it.live));else if(it.revive<1)heal(q,Math.round(q.st.hp*it.revive));else{q.hp=q.st.hp;q.pose='idle';sfx('secret');G.flash=.5;popup('부활! 체력 가득',{x:q.x+80,y:q.y+90,e:{}},'#ffe27a');}}await wait(36);m.pose='idle';B.info='';}}
// 같은 말을 반복하면 효과가 줄어든다: 100% → 40% → 10% → 0
function fade(t,k,v){const n=t.used[k]=(t.used[k]||0)+1,r=[1,.4,.1,0][Math.min(3,n-1)];if(n>1)popup('또?',{x:t.x,y:t.y-24,e:t.e},'#8f8bb0');return Math.round(v*r);}
function addMercy(t,v){t.mercy=clamp(t.mercy+v,0,t.e.last&&!B.lastGo?99:100);popup((v>0?'마음 +':'마음 ')+v+'%',t,v>0?'#ffe27a':'#8f8bb0');sfx(v>0?'warm':'cancel');}
function heal(m,v){if(ruled('seal'))v=Math.round(v/2);m.hp=Math.min(m.st.hp,Math.max(0,m.hp)+v);m.pose='idle';popup('+'+v,{x:m.x+40,y:m.y+60,e:{}},'#7dff9a');sfx('heal');}
function popup(s,t,c){B.pops.push({s:String(s),x:t.x,y:t.y-(t.e.sheet?110:60),c,t:0});}
const FX={cut:['fx_cut',32,32,4,4],cutx:['fx_cutx',32,32,4,4],boom:['fx_boom',40,40,9,4],thunder:['fx_thunder',20,28,8,6],ice:['fx_ice',32,32,10,4],spark:['fx_spark',30,35,9,4],circle:['fx_circle',32,32,4,5],claw:['fx_claw',32,32,4,4],curve:['fx_curve',32,32,4,4],water:['fx_water',40,33,11,4],spike:['fx_spike',60,48,9,3],flam:['fx_flam',40,30,5,4]};
// ── 달빛 난무 ── 밤이 내리고 보름달이 뜬다. 다섯 번 스쳐 지나가고, 여섯 번째에 달째로 벤다. 각성하면 붉은 달
const MOON=[{p:'255,95,180',b:'#ffc2e4',c:'190,220,255',s:'#dfeeff',m:'#f4f8ff',k:'#c3d2ee'},{p:'255,60,150',b:'#ffd6ec',c:'255,120,190',s:'#ffd6ec',m:'#ffd9e6',k:'#e08fb4'}]; // 달빛 난무, 달빛 난사 (최종 각성은 eclipse.js)
const MCUT=[[-.5,-96,20],[.6,92,24],[-1.25,-60,-46],[1.15,64,-40],[.05,-104,-8],[-.62,0,0]]; // 각도, 분신이 나타나는 자리
const mEase=k=>1-(1-k)**3;
async function moonOpen(m,t){B.moon={t:0,cy:t.y-(t.e.sheet?80:36),x:t.x,m,T:MOON[moonLv()],cuts:[],bits:[],gh:[],hide:0,split:0,out:0};sfx('spirit',.7);await wait(30);sfx('whoosh',1.3);const M0=B.moon;for(let i=0;i<5;i++)M0.gh.push({x:m.x+i*34,y:m.y-i*13,t:-i*2,d:3});M0.hide=1;await wait(14);}
async function moonCut(t,h){const Q=B.moon,last=h===5,[a,dx,dy]=MCUT[h%6];Q.x=t.x;if(last){Q.hush=1;await wait(22);Q.hush=0;Q.split=1;G.shake=16;G.flash=.9;sfx('slash',.6);sfx('impact',.9);}else{sfx('slash',1+h*.09);G.shake=4;Q.gh.push({x:t.x+dx-40,y:Q.cy+dy-40,t:0,d:dx<0?3:2,atk:1});}
 Q.cuts.push({a,t:0,big:last});for(let i=0;i<(last?46:9);i++){const v=rand(1,last?7:4),q=last?a+(Math.random()<.5?0:Math.PI)+rand(-.5,.5):rand(0,6.3);Q.bits.push({x:t.x,y:Q.cy,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:0,l:rand(24,52),r:rand(2,last?7:4)});}await wait(3);}
// 각성: 스무 번 베고, 선만 남은 채 1초 고요, 그리고 한꺼번에 잘린다
async function moonStorm(t){const Q=B.moon;const N=20;Q.tg=t;Q.x=t.x;for(let i=0;i<N;i++){const a=i*2.4+rand(-.25,.25),d=i*2.4+1.2,ox=rand(-46,46),oy=rand(-46,46);Q.cuts.push({a,t:0,keep:1,ox,oy});Q.gh.push({x:t.x+Math.cos(d)*118-40,y:clamp(Q.cy+Math.sin(d)*92,60,250)-40,t:0,d:Math.cos(d)<0?3:2,atk:1});for(let k=0;k<4;k++){const v=rand(1,4),q=rand(0,6.3);Q.bits.push({x:t.x+ox,y:Q.cy+oy,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:0,l:rand(18,34),r:rand(2,4)});}t.shake=6;G.shake=3;sfx('slash',.95+i*.9/N);await wait(i<4?8:i<10?5:3);}
 await wait(5);t.shake=0;Q.gh=[];Q.hush=1;Q.pose={x:t.x-210,y:Q.cy-20};sfx('whoosh',.45);await wait(44);sfx('ok',1.8);await wait(16); // 칼집에 넣는 소리
 Q.hush=0;Q.split=1;for(const c of Q.cuts){c.keep=0;c.quick=1;c.t=4;}Q.cuts.push({a:MCUT[5][0],t:0,big:1},{a:MCUT[5][0]+1.9,t:-3,big:1});for(let i=0;i<110;i++){const v=rand(2,11),q=rand(0,6.3);Q.bits.push({x:t.x,y:Q.cy,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:0,l:rand(30,64),r:rand(2,8)});}G.shake=26;G.flash=1;sfx('slash',.5);sfx('impact',.6);sfx('power',.8);}
async function moonEnd(m){const Q=B.moon;if(!Q.split)await moonCut(Q,5);await wait(20);Q.hide=0;Q.pose=null;Q.gh.push({x:m.x,y:m.y,t:0,d:3});sfx('ok',.7);Q.out=1;await wait(20);B.moon=null;}
function moonTick(Q){Q.t++;for(const k of['cuts','bits','gh'])for(const q of Q[k])q.t++;for(const b of Q.bits){b.x+=b.vx;b.y+=b.vy;b.vx*=.95;b.vy=b.vy*.95+.04;}Q.cuts=Q.cuts.filter(q=>q.keep||q.t<(q.quick?17:40));Q.bits=Q.bits.filter(q=>q.t<q.l);Q.gh=Q.gh.filter(q=>q.t<18);if(Q.split)Q.split++;if(Q.out)Q.out++;}
// 적 뒤: 밤하늘과 보름달 (마지막 일격에 둘로 갈라진다)
function moonBack(){const Q=B.moon,T=Q.T,a=clamp(Q.t/20,0,1)*(Q.out?clamp(1-Q.out/20,0,1):1);g.save();g.globalAlpha=a;const s=g.createLinearGradient(0,0,0,330);s.addColorStop(0,'#04061a');s.addColorStop(1,T===MOON[1]?'#3a1238':'#16285a');g.fillStyle=s;g.fillRect(0,0,640,330);
 for(let i=0;i<46;i++){g.globalAlpha=a*(.35+.5*Math.abs(Math.sin(G.t/22+i*1.7)));g.fillStyle=T.s;const q=i%5?2:3;g.fillRect((i*137)%640,(i*71)%300,q,q);}g.globalAlpha=a;
 const X=clamp(Q.x-40,150,490),Y=150+(1-mEase(clamp(Q.t/36,0,1)))*220,R=112,k=Q.split?mEase(clamp(Q.split/34,0,1)):0,A=MCUT[5][0];glow(X,Y,R*2.1,T.c,.5);
 for(const d of k?[-1,1]:[0]){g.save();g.translate(X,Y);if(d){g.rotate(A);g.translate(d*k*16,d*k*22);g.beginPath();g.rect(-R*2,d<0?-R*2:0,R*4,R*2);g.clip();g.rotate(-A);}g.fillStyle=T.m;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.fillStyle=T.k;for(const[x,y,r]of[[-40,-30,20],[28,-52,12],[44,14,24],[-16,42,16],[-62,20,9],[6,-6,10]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.restore();}
 g.fillStyle=`rgba(${T.c},.10)`;for(let i=0;i<4;i++){const x=((i*230+G.t*(.5+i*.2))%900)-200;g.fillRect(x|0,196+i*26,240,8);}g.restore();}
// 적 앞: 분신, 초승달 모양 칼자국, 달 조각
function moonFront(){const Q=B.moon,T=Q.T,img=imgOf(Q.m.k);if(Q.hush){g.fillStyle='rgba(0,0,8,.55)';g.fillRect(0,0,640,322);}
 for(const q of Q.gh){if(q.t<0)continue;const k=1-q.t/18;actor(img,q.d,q.atk?4:G.t%8<4?1:3,q.x+(q.atk?(q.d===3?1:-1)*mEase(q.t/18)*46:0),q.y,5,{alpha:k*.9,filter:T!==MOON[0]?'grayscale(1) sepia(1) hue-rotate(280deg) saturate(2.6) brightness(1.4)':'grayscale(1) sepia(1) hue-rotate(180deg) saturate(1.5) brightness(1.9)'});}
 if(Q.pose)actor(img,2,0,Q.pose.x,Q.pose.y,5,{filter:'brightness(1.15)'});
 g.save();g.beginPath();g.rect(0,0,640,322);g.clip();
 for(const c of Q.cuts){if(c.t<0)continue;const L=c.big?430:185,o=mEase(clamp(c.t/(c.big?7:6),0,1)),f0=1-clamp((c.t-6)/(c.keep||c.quick?11:34),0,1),f=c.keep?Math.max(.22,f0):f0;g.save();g.translate(Q.x+(c.ox||0),Q.cy+(c.oy||0));g.rotate(c.a);for(const[w,col,al]of[[c.big?52:40,`rgb(${T.p})`,.55],[c.big?28:24,`rgb(${T.p})`,.9],[c.big?8:7,'#ffe6f4',1]]){g.globalAlpha=al*(c.keep?Math.max(.75,f):f);g.fillStyle=col;const x0=-L,x1=-L+2*L*o,W=w*(c.keep?.07+.93*f0:c.quick?.5*f:.35+.65*f);g.beginPath();g.moveTo(x0,0);g.quadraticCurveTo((x0+x1)/2,-W*(c.big?1:2.1),x1,0);g.quadraticCurveTo((x0+x1)/2,c.big?W:-W*.7,x0,0);g.fill();}g.restore();}
 for(const b of Q.bits){g.globalAlpha=1-b.t/b.l;g.fillStyle=b.r>4?'#fff':T.b;g.save();g.translate(b.x,b.y);g.rotate(b.t*.12);g.beginPath();g.moveTo(0,-b.r*1.6);g.lineTo(b.r*.7,0);g.lineTo(0,b.r*1.6);g.lineTo(-b.r*.7,0);g.fill();g.restore();}g.restore();}
function fx(n,t){B.fx.push({q:FX[n],x:t.x,y:t.y-(t.e.sheet?80:36),t:0});}
async function damage(t,v,c='#fff'){if(ruled('x2'))v*=2;if(B.war)B.war.dmg+=v;else t.hp-=v;if(t.e.last&&!B.lastGo&&t.hp<1)t.hp=1;t.shake=14;popup(v,t,c);sfx('hit',rand(.9,1.1));
 if(t.hp<=0){t.hp=0;t.gone=true;B.exp=(B.exp||0)+t.e.exp;B.gold=(B.gold||0)+t.e.gold;G.S.kills++;if(t.e.boss)G.lastSpared=false;t.dead=true;await wait(12);sfx('whoosh',.7);for(let i=0;i<20;i++){t.alpha=1-i/20;t.x+=3;await wait(1);}}}
// ── 공격: 막대가 표시에 올 때 누르기 ──
async function attackPhase(list){const rows=list.map((a,i)=>({a,x:560+i*95+rand(0,50),v:7.2,q:null}));const MARK=140;let hint=G.S.flags.atkHint?0:1;G.S.flags.atkHint=1;
 await layer({t:0,rows,update(){this.t++;const live=rows.filter(r=>r.q===null);for(const r of live)r.x-=r.v;const f=live.sort((a,b)=>a.x-b.x)[0];
   if(f&&hit.ok&&f.x<520){const d=Math.abs(f.x-MARK);f.q=d<9?1.5:Math.max(.55,1.25-d/170);f.stop=f.x;sfx(d<9?'power':'slash');}
   for(const r of rows)if(r.q===null&&r.x<92)r.q=0;
   if(rows.every(r=>r.q!==null)){this.end=(this.end||0)+1;if(this.end>14)this.close();}},
  draw(){text(hint?'막대가 노란 칸에 왔을 때 확인(Z)!':'',320,298,{small:1,align:'center',color:'#ffd866'});rows.forEach((r,i)=>{const T=rows.length>2,H=T?26:34,y=(T?376:380)+i*(T?34:44);text(r.a.m.name,28,y+(T?1:4),{small:1});g.fillStyle='#2a2742';g.fillRect(92,y,520,H);g.fillStyle='#c8992e';g.fillRect(MARK-10,y,20,H);g.fillStyle='#ffe9a8';g.fillRect(MARK-2,y,4,H);if(r.q!==0){g.fillStyle=r.q===1.5?'#ffe27a':'#fff';if(r.x<612)g.fillRect((r.stop??r.x)-4,y-3,8,H+6);}if(r.q!==null)text(r.q===1.5?'완벽!':r.q>1?'좋아!':r.q?'음...':'놓쳤다',400,y+(T?1:5),{color:r.q===1.5?'#ffe27a':'#fff'});});}});
 for(const r of rows){const m=r.a.m;if(!foes().length)break;const t=retarget(r.a.t);if(!r.q){popup('빗나감',t,'#8f8bb0');await wait(16);continue;}
  m.pose='attack';m.sw=14;fx(r.q===1.5?'cutx':'cut',t);sfx('slash');await wait(7);const crit=Math.random()<m.st.crit;await damage(t,Math.max(1,Math.round(m.st.atk*DMG*r.q*(crit?1.5:1)*rand(.95,1.05)-t.e.def)),crit||r.q===1.5?'#ffd866':'#fff');B.tp=Math.min(100,B.tp+(r.q===1.5?8:5));await wait(16);m.pose='idle';}}
// 잡몹: 가진 공격을 다 쓸 때까지 같은 공격을 다시 쓰지 않는다
function nextPat(f,ps){if(!f.bag||!f.bag.length)f.bag=shuffled(ps).sort((a,b)=>(a===f.lastPat)-(b===f.lastPat));return f.lastPat=f.bag.shift();}
const shuffled=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(q=>q[1]);
const triesOf=id=>G.S.flags['try_'+id]||0;
const speech=async(f,s)=>{if(G.said)G.said.push(s);f.say=s;await layer({t:0,update(){if((hit.ok&&this.t>8)||++this.t>110)this.close();}});f.say='';};
// 이야기대로 싸우는 보스: show(전반) show2(후반) alone(혼자 남음) 순서대로. 재도전이면 again(재도전 전용)을 먼저 쓰고 나머지는 섞는다
async function showStep(fs){const f=fs[0],e=f.e,W=B.sh=B.sh||{},n=G.rematch?1:triesOf(B.foes[0].id),half=f.hp<f.max/2||f.mercy>=50,key=fs.length>1||!e.alone?(half&&e.show2?'show2':'show'):'alone';
 if(e.last&&!B.lastGo&&(f.hp<f.max*.12||f.mercy>=90)){B.lastGo=1;for(const q of e.last.say)await speech(f,q);if(e.last.lumi)await note('루미: "'+e.last.lumi+'"');B.lastPat=e.last.p;G.shake=10;return[e.last.p];}
 if(key!==W.key){W.key=key;const first=!W.seen;if(first&&n&&e.greet&&!G.rematch)for(const q of e.greet.filter(q=>n>=q[0]).pop()[1])await speech(fs[fs.length>1&&q===e.greet[0][1][1]?1:0],q.replace('$',NAME3[G.S.flags.diedTo]||'그거'));W.seen=1;W.i=0;W.o=n?shuffled(e[key]):[...e[key]];if(n&&first&&e.again)W.o.unshift(...(n>1?shuffled(e.again):e.again.slice(0,1)));if(!first&&e.turn&&e.turn[key]){G.shake=12;G.flash=.8;sfx('impact',.7);for(const q of e.turn[key])q[0]==='*'?await note(q.slice(1)):await speech(f,q);}}
 else if(W.i>=W.o.length){W.i=0;const l=W.o[W.o.length-1];W.o=shuffled(e[key]).sort((a,b)=>(a===l)-(b===l));}
 const q=W.o[W.i++],who=q.w?fs.find(z=>z.id===q.w)||f:f;W.used=W.used||new Set();const line=W.used.has(q)?null:q.s;W.used.add(q);if(line)await speech(who,line);if(q.l&&line)await note('루미: "'+q.l+'"');const p=[].concat(q.p);B.lastPat=p[0];return p;}
async function lastDone(f){B.lastGo=2;f.hp=Math.min(f.hp,1);if(f.mercy>=50)f.mercy=100;for(const q of f.e.last.end)await note(q);}
// ── 적의 차례: 탄막 피하기 ──
async function enemyPhase(){const fs=foes();B.mode='dodge';for(const f of fs)if(f.e.say)f.say=pick(f.e.say);if(!fs[0].e.show)await layer({t:0,update(){if((hit.ok&&this.t>8)||++this.t>75)this.close();}});for(const f of fs)f.say='';
 if(fs[0].e.last&&B.lastGo===2){await speech(fs[0],pick(fs[0].e.last.tired));B.party.forEach(m=>{if(m.pose==='guard')m.pose='idle';});return;}
 const step=fs[0].e.show?await showStep(fs):null;
 const box={x:235,y:78,w:170,h:170},s={x:320,y:163};B.box=box;B.soul=s;B.bullets=[];B.inv=0;B.took={};const rev=ruled('rev');
 const hard=fs.some(f=>f.e.boss&&(f.hp<f.max/2||f.mercy>=50))?1:0,spd=(B.buff.slow?.62:1)*(B.war?.94+.05*B.war.heat:1),sr=B.buff.shadow?2.5:4.5;
 const D={heat:B.war?B.war.heat:0,box,s,many:[0,.82,1.25,1.65][fs.length],push:null,hard,spd,add:null,mode:null,t:0,good:n=>{B.tp=Math.min(100,B.tp+n);},boss:o=>{B.act={...o,f:cur};}};B.D=D;
 const duo=fs.length>1&&fs[0].e.duo; // 둘이 함께 쓰는 공격은 한 번에 하나만
 let runs=step?step.map((p,i)=>({f:fs[(B.turn+i)%fs.length],p:PATTERNS[p]})):duo?[{f:fs[B.turn%fs.length],p:PATTERNS[duo[(B.turn-1)%duo.length]]}]:fs.map(f=>{const ps=hard&&f.e.pats2||f.e.pats,p=f.e.boss?ps[(B.turn-1)%ps.length]:nextPat(f,ps);return{f,p:PATTERNS[p]};});
 {const u=runs.filter(r=>r.p.uni);if(u.length){runs=[pick(u)];D.many=1;}} // 상자나 조작이 바뀌는 공격은 혼자 쓴다
 const sz=runs[0].p.box;if(sz){box.w=sz[0];box.h=sz[1];box.x=320-sz[0]/2;box.y=163-sz[1]/2;}D.mode=runs[0].p.mode||null;B.shots=[];B.umb=B.umb||[0,-1];let cool=0;
 let cur=null;const dur=Math.max(...runs.map(r=>r.p.dur));D.add=b=>{b.t=0;b.src=cur;B.bullets.push(b);};
 const tipped=G.S.flags.dodgeHint;G.S.flags.dodgeHint=1;B.open=0;
 await layer({t:0,update(){if(B.open<1){B.open=Math.min(1,B.open+.08);return;}const t=this.t++;
   const v=(held.no?1.5:2.9)*(solo()?1:JOBS[G.S.job].speed||1),dx=(held.right?1:0)-(held.left?1:0),dy=((held.down?1:0)-(held.up?1:0))*(rev?-1:1),k=dx&&dy?.72:1;
   B.mode2=D.mode;D.push=null;D.t=t;D.tap=hit.ok||hit.tap;B.act=null;if(t<dur-60)for(const r of runs){cur=r.f;r.p.tick(t,D);}if(B.war&&t<dur-60)warTick(t,D);if(D.path)[box.x,box.y,box.w,box.h]=D.path(t);s.moving=!!(dx||dy);
   soulMove(D,s,{x:dx,y:dy,up:held.up,upHit:hit.up,downHit:hit.down},box,v);
   if(D.mode==='umb'){const c=[box.x+box.w/2,box.y+box.h/2];s.x+=(c[0]-s.x)*.3-dx*v*k*.3;s.y+=(c[1]-s.y)*.3-dy*v*k*.3;if(Math.hypot(c[0]-s.x,c[1]-s.y)<6)[s.x,s.y]=c;const e=hit.left?[-1,0]:hit.right?[1,0]:hit.up?[0,-1]:hit.down?[0,1]:null;if(e)B.umb=e;else if(!!dx!==!!dy)B.umb=[dx,dy];}
   if(D.mode==='shoot'){if(cool>0)cool--;if((hit.ok||held.ok)&&!cool){cool=13;B.shots.push({x:s.x,y:s.y-12});sfx('move',1.9);}for(const q of B.shots){q.y-=6.5;for(const b of B.bullets)if(b.soft&&!b.dead&&!q.dead&&Math.hypot(b.x-q.x,b.y-q.y)<b.r+9){q.dead=1;b.dead=true;B.tp=Math.min(100,B.tp+1.5);sfx('graze');B.pops.push({s:'✦',x:b.x,y:b.y,c:'#ffe27a',t:30});}}B.shots=B.shots.filter(q=>!q.dead&&q.y>box.y-30);}
   if(B.inv>0)B.inv--;B.grz=(B.grz||0)*.85;
   for(const b of B.bullets){b.t++;b.x+=b.vx*spd;b.y+=b.vy*spd;b.fn&&b.fn(b);if(b.dead)continue;
    if(b.t>(b.life||420)||b.x<-60||b.x>700||b.y>330&&b.vy>=0||b.y<-60&&b.vy<=0){b.dead=true;continue;}
    if(b.rain){if(Math.hypot(b.x-s.x,b.y-s.y)<14){b.dead=true;const m=alive()[0];if(m.hp<m.st.hp){const h=Math.max(1,Math.round(m.st.hp*.03));m.hp=Math.min(m.st.hp,m.hp+h);popup('+'+h,{x:m.x+40,y:m.y+60,e:{}},'#7dff9a');}sfx('warm',1.5);}continue;}
    if(D.mode==='umb'&&b.umb){const X=b.x-s.x,Y=b.y-s.y,q=Math.hypot(X,Y);if(q<30&&(X*B.umb[0]+Y*B.umb[1])/q>.75){b.dead=true;B.tp=Math.min(100,B.tp+1.5);B.umbHit=8;sfx('ok',1.5);continue;}}
    const d=b.hit?b.hit(b,s):Math.hypot(b.x-s.x,b.y-s.y)-b.r;
    if(d<sr){if(!B.inv){hurt(b);if(!b.hit)b.dead=true;}}
    else if(d<sr+15&&!b.gz&&!B.inv&&!b.blue){b.gz=1;B.star=Math.min(12,(B.star||0)+1);B.tp=Math.min(100,B.tp+2.5);B.grz=1;sfx('graze');}}
   B.bullets=B.bullets.filter(b=>!b.dead);
   if(!alive().length||t>dur)this.close();},
  draw(){if(D.mode==='jump')text('← → 로 움직이고, 위쪽을 누르면 뛴다!',320,276,{small:1,align:'center',color:'#ffe27a'});else if(D.mode==='lane')text('위아래로 줄을 갈아타자!',320,276,{small:1,align:'center',color:'#ffe27a'});else if(D.mode==='duel')text('"지금!"이 뜨면 바로 확인 키! 먼저 누르면 진다',320,276,{small:1,align:'center',color:'#ffe27a'});else if(D.mode==='umb')text('방향키로 우산을 돌려서 막자!',320,268,{small:1,align:'center',color:'#ffe27a'});else if(D.mode==='shoot')text('확인(Z)을 누르면 빛을 쏜다! 누르고 있어도 된다',320,268,{small:1,align:'center',color:'#ffe27a'});else if(B.bullets.some(b=>b.org))text('파란 빛은 멈추고, 주황 빛은 움직이면 안 맞는다!',320,268,{small:1,align:'center',color:'#ffd0a0'});else if(B.bullets.some(b=>b.blue))text('파란 빛은 가만히 멈추면 안 맞는다!',320,268,{small:1,align:'center',color:'#7fdcff'});else if(!tipped)text('방향키로 피하자! 아슬아슬하게 피하면 TP가 찬다',320,268,{small:1,align:'center',color:'#ffd866'});}});
 B.mode2=null;B.act=null;B.D=null;B.shots=[];B.bullets=[];for(let i=0;i<10;i++){B.open=1-(i+1)/10;await wait(1);}B.box=null;B.party.forEach(m=>{if(m.pose==='guard')m.pose='idle';});if(fs.some(f=>f.e.ink&&!f.gone))B.ink=[Math.random()*5|0,Math.random()*5|0];B.rule=B.rule2=null;if(step&&B.lastGo===1&&alive().length)await lastDone(fs[0]);}
function hurt(b){const al=alive(),bf=B.buff,tank=(bf.taunt||bf.behind)&&al.find(q=>q.k==='dori'),m=tank||pick(al),f=b.src;
 let d=b.dmg?b.dmg*(m.pose==='guard'?.6:1):f.e.pct?m.st.hp*f.e.pct*(.75+.25*(B.war?B.war.heat:1))*(m.pose==='guard'?.6:1):f.e.atk*(f.weak||1)*(m.pose==='guard'?.6:1)-m.st.def*.5;if(b.mul)d*=b.mul;if(ruled('x2'))d*=2;
 d*=Math.min(bf.wall?.4:1,bf.lid||bf.behind?.55:1);if(tank)d*=.75;if(bf.doze)d*=.75;if(bf.hide){B.pot=(B.pot||0)+d*.7;d*=.3;}d=Math.max(1,Math.round(d*(b.dmg?1:rand(.9,1.1))));
 if(d>=m.hp&&worn('ribbon')&&!B.saved){B.saved=1;d=Math.max(0,m.hp-1);G.flash=.7;sfx('secret');popup('1등 리본!',{x:m.x+40,y:m.y+30,e:{}},'#ffe27a');}
 B.hits++;let held3=0;if(d>=m.hp&&B.saves>0){B.saves--;held3=1;d=Math.max(0,Math.ceil(m.hp)-1);G.flash=.7;sfx('secret');popup(`등불! (${B.saves}번 남음)`,{x:m.x+60,y:m.y+30,e:{}},'#ffe27a');}
 B.took[m.k]=(B.took[m.k]||0)+d;m.hp=Math.max(0,m.hp-d);m.shake=16;B.inv=held3?90:worn('coat')?64:40;G.shake=5;sfx('hurt');popup(d,{x:m.x+40,y:m.y+60,e:{}},'#ff7a7a');if(m.hp<=0)m.pose='down';}
async function endWin(){const S=G.S;G.lastHits=B.hits;B.mode='act';for(const m of B.party){const f=Math.round(m.st.hp*(m.hp>0?.12:.25));m.hp=clamp(m.hp+f,1,m.st.hp);m.pose='cast';}
 bgm(null);sfx('win');const ex=B.exp||0,pay=(B.opt&&B.opt.pay)??1,go=Math.round((B.gold||0)*pay*GOLD);S.gold+=go;S.exp+=ex;for(const m of B.party)S[HPK[m.k]]=m.hp;
 const got={};let bk=null;for(const f of B.foes){const e=f.e;if(e.drop){const n=e.boss?1:1+(Math.random()<.45?1:0);got[e.drop]=(got[e.drop]||0)+n;S.mats[e.drop]=(S.mats[e.drop]||0)+n;}if(e.book&&!S.books[e.book]){const c=S.luck[e.book]=(S.luck[e.book]||0)+1;if(Math.random()<c*.12)bk=e.book;}}
 await note(`싸움이 끝났다! 경험치 ${ex}, ${go}골드.`+(pay<1&&go?' (재대결)':'')+(Object.keys(got).length?'\n전리품: '+Object.entries(got).map(([k,n])=>`${MATS[k]} x${n}`).join(', '):''));
 if(Math.random()<.08*B.foes.length&&!B.foes[0].e.boss){S.items.ward=(S.items.ward||0)+1;await note('강화 보호권을 주웠다!');}
 if(bk){S.books[bk]=1;sfx('secret');await note(`스킬북 "${SKILLS[bk].name}"을 얻었다!\n메뉴의 스킬에서 배울 수 있다.`);}
 if(B.awk){sfx('power');G.flash=1;await note(`${SKILLS[B.awk].name}이(가) 각성했다! 위력이 크게 올랐다!`.replace('이(가)',(SKILLS[B.awk].name.charCodeAt(SKILLS[B.awk].name.length-1)-44032)%28?'이':'가'));}
 await noHitWin();
 while(S.lv<MAX_LV&&S.exp>=expNext(S.lv)){S.exp-=expNext(S.lv);S.lv++;S.pts+=2;healAll();sfx('level');await note((`레벨 ${S.lv}(이)가 되었다! 체력이 모두 회복되었다.`+(solo()?'':'\n스킬 점수 2점을 얻었다. 메뉴(C)에서 스킬을 배우자!')).replace('(이)가',[1,3,6,7,8,0].includes(S.lv%10)?'이':'가'));
  if(S.lv===3&&S.job==='novice')await note('이제 전직할 수 있다!\n마을의 빨간 지붕 도장으로 스승님을 찾아가자.');if(S.lv===8&&S.flags.lumi)await note('루미가 새 스킬 "모두의 기도"를 익혔다!');if(S.lv===18&&S.flags.dori)await note('도리가 새 스킬 "모두 내 뒤로!"를 익혔다!');}
 await fadeTo(1);return'win';}
const soloOver=()=>{const n=B?triesOf(B.foes[0].id):0,L=['...아니야. 이번엔 안 잠들 거야.','아까보다 오래 버텼어. 진짜야.','등지기는 원래 매일 다시 켜는 거야.','하루라면 여기서 뭐라고 했을까. "가자." ...응.','나 이제 저 공격 꿈에도 나와. 그럼 피할 수 있어!','괜찮아. 불은 꺼지면 또 켜면 돼.'];return L[n%L.length];};
function gameOver(){let i=0;return layer({noTap:1,t:0,update(){this.t++;if(this.t<50)return;if(hit.up||hit.down){i^=1;sfx('move');}if(hit.ok){sfx('ok');this.close(i===0);}},draw(){g.fillStyle='#000';g.fillRect(0,0,640,480);text('눈앞이 깜깜해졌다...',320,130,{align:'center'});text(solo()?'루미: "'+soloOver()+'"':G.S.flags.lumi?'루미: "아직 포기하기엔 일러!"':'하지만 별은 아직 하루를 부르고 있다.',320,180,{align:'center',color:'#ffb3c7'});if(this.t>=50)['다시 도전하기',solo()?'처음 떨어진 곳으로':'마을로 돌아가기'].forEach((s,k)=>text((k===i?'▶ ':'')+s,320,270+k*42,{align:'center',color:k===i?'#ffd866':'#fff'}));}});}
// ── 전투 화면 ──
function battleUpdate(){if(!B)return;if(B.moon)moonTick(B.moon);if(B.ecl)eclTick(B.ecl);for(const p of B.pops)p.t++;B.pops=B.pops.filter(p=>p.t<55);for(const f of B.fx)f.t++;B.fx=B.fx.filter(f=>f.t<f.q[3]*3);for(const m of [...B.party,...B.foes]){if(m.shake>0)m.shake--;if(m.sw>0)m.sw--;}B.dim+=((B.box?1:0)-B.dim)*.12;}
function battleDraw(){if(!B)return;
 g.fillStyle='#0a0718';g.fillRect(0,0,640,480);const boss=B.foes[0].e.boss,stg=STAGE[B.foes[0].id];g.lineWidth=2;
 if(stg)stageDraw(stg);else for(let k=0;k<2;k++){const s=(G.t*(k?.5:-.25))%48;g.strokeStyle=k?(boss?'#5c1f3a':'#34306e'):(boss?'#331226':'#1c1a42');g.beginPath();for(let i=-1;i<15;i++){g.moveTo(i*48+s,0);g.lineTo(i*48+s,330);g.moveTo(0,i*48+s);g.lineTo(640,i*48+s);}g.stroke();}
 if(B.moon)moonBack();
 for(const f of B.foes){if(f.alpha<=0||f.gone&&f.alpha<.08)continue;const sx=f.shake?Math.sin(f.shake*2)*f.shake*.6:0;g.globalAlpha=f.alpha;const pre=g.globalAlpha;if(B.tgt===f&&G.t%16<8)g.filter='brightness(1.7)';
  const mq=B.moon,ck=mq&&mq.tg===f&&mq.split?mEase(clamp(mq.split/6,0,1))*(1-clamp((mq.split-36)/12,0,1)):0;for(const sd of ck>0?[-1,1]:[0]){if(sd){const A=MCUT[5][0];g.save();g.translate(mq.x,mq.cy);g.rotate(A);g.translate(sd*ck*24,sd*ck*17);g.beginPath();g.rect(-400,sd<0?-400:0,800,400);g.clip();g.rotate(-A);g.translate(-mq.x,-mq.cy);g.globalAlpha=pre;}
  const act=B.act&&(B.act.all||B.act.f===f)?B.act:null;if(act&&act.hide){g.filter='none';g.globalAlpha=1;continue;}const mv=B.box&&STAGE[f.id]&&STAGE[f.id].mv?STAGE[f.id].mv(G.t):null,bent=act||mv;if(bent){const q=f.e.sheet,h=q?q[1]*q[3]*.5:46,a=act||{};g.save();g.translate(f.x+(a.x||0)+(mv?mv[0]:0),f.y-h+(a.y||0)+(mv?mv[1]:0));g.rotate((a.r||0)+(mv?mv[2]||0:0));g.translate(-f.x,-f.y+h);}
  if(act&&act.img){if(f.e.filter)g.filter=f.e.filter;const k=f.e.sheet[3];g.save();g.translate(f.x+sx,f.y+(act.dy||0)*k);if(act.flip)g.scale(-1,1);g.drawImage(IMG[act.img],act.fr*act.w,0,act.w,act.h,-act.w*k/2,-act.h*k,act.w*k,act.h*k);g.restore();}
  else if(f.e.sheet){if(f.e.filter)g.filter=f.e.filter;drawSheet(f.e,f.x+sx,f.y+(f.id==='shade'?Math.sin(G.t/20)*6-14:0));}else{const fl=f.e.fly?Math.sin(G.t/14)*8:0;g.globalAlpha=pre;actor(f.e.img,2,(G.t/11|0)%4,f.x-(f.e.one?48:40)+sx,f.y-(f.e.one?92:76)+fl,f.e.one?6:5,{alpha:pre,filter:g.filter});}
  if(bent)g.restore();if(sd)g.restore();}
  g.filter='none';g.globalAlpha=1;if(f.poison&&!f.gone)text('독',f.x+34,f.y-80,{small:1,color:'#c58bff'});if(f.mercy>=100&&!f.gone)star(f.x-36,f.y-78,8+Math.sin(G.t/9)*2,'#ffe27a');}
 for(const m of B.party){if(B.moon&&B.moon.hide&&B.moon.m===m)continue;const img=imgOf(m.k),sx=m.shake?Math.sin(m.shake*2)*m.shake*.5:0;let c=3,r=0;if(m.pose==='attack')r=4;if(m.pose==='cast'){c=1;r=6;}if(m.pose==='down'){c=0;r=6;}if(m.pose==='guard')r=5;if(m.pose==='idle')r=G.t%60<30?0:2;
  const up=B.cur===m;actor(img,c,r,m.x+sx+(up?14:0),m.y,5,{filter:B.tgt===m&&G.t%16<8||up&&G.t%50<8?'brightness(1.5)':'none',alpha:m.pose==='down'?.6:1});if(m.k==='hero'&&m.pose!=='down')drawWeapon(m.x+sx+(up?14:0)+(m.pose==='attack'?66:60),m.y+66,m.sw>0?-1.1+(14-m.sw)/14*2.7:m.pose==='attack'?1.5:.35,4);if(m.k==='lumi'&&G.S.flags.staff&&!B.solo&&m.pose!=='down')drawStaff(m,m.x+sx+(up?14:0));if(m.k==='dori'&&m.pose!=='down'){const u=B.buff.taunt||B.buff.behind||B.buff.lid||m.pose==='guard';if(u)glow(m.x+72,m.y+48,40,'255,200,90',.45);g.drawImage(IMG.lid,m.x+sx+(u?50:46)+(m.pose==='attack'?22:0),m.y+(u?22:34),u?54:42,u?54:42);}}
 if(B.foes[0].e.ch===4){const h=B.sh&&B.sh.key==='show2',n=h?70:26;for(let i=0;i<n;i++){const v=1+i%3*.6,z=2+i%3;g.fillStyle=`rgba(235,246,255,${h?.75:.5})`;g.fillRect(((i*97+Math.sin(G.t/40+i)*18-G.t*(h?1.6:.3))%660+660)%660-10|0,(i*61+G.t*v)%322|0,z,z);}}else if(B.sh&&B.sh.key==='show2'){g.fillStyle='rgba(160,215,255,.45)';const n=B.lastGo===2?90:34;for(let i=0;i<n;i++)g.fillRect((i*97+G.t*.6)%640|0,(i*61+G.t*(5+i%3))%322|0,2,10+i%3*4);} // 천 년 만의 비
 if(B.dim>.02){g.fillStyle=`rgba(4,2,14,${B.dim*.55})`;g.fillRect(0,0,640,330);}
 if(B.moon)moonFront();
 for(const f of B.fx){const q=f.q,k=f.t/3|0,s=q[4]*(boss?1.5:1);g.drawImage(IMG[q[0]],k*q[1],0,q[1],q[2],f.x-q[1]*s/2,f.y-q[2]*s/2,q[1]*s,q[2]*s);}
 if(B.box){const b=B.box,o=B.open,w=b.w*o,h=b.h*o,x=b.x+(b.w-w)/2,y=b.y+(b.h-h)/2,rot=B.D&&B.D.rot;if(rot){g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.rotate(rot);g.translate(-b.x-b.w/2,-b.y-b.h/2);}g.fillStyle=stg?stg.fr:'#8f7bff';g.fillRect(x-5,y-5,w+10,h+10);g.fillStyle='#05030c';g.fillRect(x,y,w,h);
  if(o>=1){g.save();if(ruled('rev')){g.translate(0,2*b.y+b.h);g.scale(1,-1);}for(const q of B.bullets)if(!q.top)q.draw(q);for(const q of B.bullets)if(q.top)q.draw(q);const s=B.soul;for(const q of B.shots||[]){g.fillStyle='rgba(255,226,122,.45)';g.fillRect(q.x-4,q.y-10,8,20);g.fillStyle='#fffbe0';g.fillRect(q.x-2,q.y-8,4,16);}if(B.mode2==='umb')drawUmb(s);if(B.mode2==='shoot'){g.fillStyle='#ffe27a';g.beginPath();g.moveTo(s.x,s.y-22);g.lineTo(s.x+5,s.y-14);g.lineTo(s.x-5,s.y-14);g.fill();}if(!(B.inv&&B.inv%8<4)){glow(s.x,s.y,26,B.grz>.1?'255,255,255':'255,200,90',.55);const r=B.buff.shadow?6:10;g.fillStyle=B.grz>.15?'#fff':'#ffb52e';g.beginPath();g.moveTo(s.x,s.y-r-2);g.lineTo(s.x+r-2,s.y);g.lineTo(s.x,s.y+r+2);g.lineTo(s.x-r+2,s.y);g.fill();g.fillStyle='#fff6d8';g.fillRect(s.x-2,s.y-3,4,6);}g.restore();}if(rot)g.restore();}
 if(B.rule&&B.rule!=='none'||B.rule&&B.mode==='menu'){const rs=[B.rule,B.rule2].filter(Boolean),n=rs.length;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(320-58*n,288,116*n,30);rs.forEach((k,i)=>text(RULES[k].name,320+(i*2-n+1)*56,291,{align:'center',color:RULES[k].color}));}
 for(const f of B.foes)if(f.say){g.font='20px G9';const w=g.measureText(f.say).width+24,x=Math.min(f.x-w/2,630-w),y=Math.max(8,f.y-(f.e.sheet?Math.min(270,f.e.sheet[1]*f.e.sheet[3]+46):122));g.fillStyle='#fff';g.fillRect(x,y,w,36);g.beginPath();g.moveTo(f.x-8,y+36);g.lineTo(f.x+8,y+36);g.lineTo(f.x,y+48);g.fill();text(f.say,x+12,y+8,{small:1,color:'#111',shadow:0});}
 // 아래 정보 칸
 g.fillStyle='#07060d';g.fillRect(0,322,640,158);g.fillStyle='#4b4570';g.fillRect(0,322,640,3);g.fillRect(0,368,640,2);
 if(B.info)text(B.info,34,386);
 const W3=B.party.length>2;B.party.forEach((m,i)=>{const x=W3?84+i*186:92+i*272,low=m.hp<m.st.hp*.3?'#ff5d5d':'#6be37d',hpT=m.hp>0?`${Math.ceil(m.hp)}/${m.st.hp}`:'기절',hc=m.hp>0?'#fff':'#ff7a7a';if(B.cur===m){g.fillStyle='#2b2750';g.fillRect(x-4,326,W3?182:268,41);}g.drawImage(IMG[imgOf(m.k)+'_face'],x,329,36,36);
  if(W3){text(m.name,x+42,327,{small:1});text(hpT,x+174,327,{small:1,align:'right',color:hc});bar(x+44,354,130,8,m.hp/m.st.hp,low);}else{text(m.name,x+42,337,{small:1});bar(x+88,342,86,12,m.hp/m.st.hp,low);text(hpT,x+260,337,{small:1,align:'right',color:hc});}});
 text('TP',10,329,{size:12});text(Math.floor(B.tp)+'%',10,342,{small:1,color:'#ffb347'});g.fillStyle='#3a2a10';g.fillRect(62,328,12,36);g.fillStyle=B.tp>=100?'#ffe27a':'#ff9a2e';const th=36*B.tp/100;g.fillRect(62,364-th,12,th);
 if(!B.solo){const t=[];if(B.lampT>0)t.push([`별등 ${Math.min(3,B.lampT)}턴`,'#ffe27a']);if(B.echo)t.push(['거울 빛','#9fdcff']);if(worn('lantern'))t.push([`등불 ${B.saves}`,'#ffb3c7']);t.forEach(([q,c],i)=>text(q,14,14+i*24,{small:1,color:c}));}
 for(const p of B.pops){const y=p.y-Math.min(p.t,14)*1.6;g.globalAlpha=p.t>42?(55-p.t)/13:1;text(p.s,p.x,y,{align:'center',color:p.c});g.globalAlpha=1;}
 if(B.ecl)eclDraw();}

function drawUmb(s){const a=Math.atan2(B.umb[1],B.umb[0]),h=B.umbHit>0?B.umbHit--:0;B.uA=B.uA??a;B.uA+=Math.atan2(Math.sin(a-B.uA),Math.cos(a-B.uA))*.5;g.save();g.translate(s.x,s.y);g.strokeStyle='rgba(143,176,255,.35)';g.lineWidth=2;g.beginPath();g.arc(0,0,27,0,7);g.stroke();g.rotate(B.uA);g.fillStyle='#8a6a4a';g.fillRect(8,-1.5,18,3);g.lineWidth=7;g.strokeStyle=h?'#fff':'#ff7fa8';g.beginPath();g.arc(0,0,27,-.78,.78);g.stroke();g.lineWidth=2;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,31,-.75,.75);g.stroke();g.restore();}
function drawSheet(e,cx,by,s,fr){const q=e.sheet;s=s||q[3];g.drawImage(IMG[e.img],(fr??(G.t/10|0)%q[2])*q[0],0,q[0],q[1],Math.round(cx-q[0]*s/2),Math.round(by-q[1]*s),q[0]*s,q[1]*s);}
function drawWeapon(x,y,rot,s,w){w=w||curWep();const i=IMG['w_'+w.id];g.save();g.translate(x,y);g.rotate(rot);if(w.enh>=5)glow(0,-i.height*s/2,i.height*s*.8,w.enh>=10?'255,120,220':w.enh>=7?'255,210,90':'120,210,255',.45+.15*Math.sin(G.t/12));g.drawImage(i,-i.width*s/2,-i.height*s+4,i.width*s,i.height*s);g.restore();}
// 별등 지팡이: 루미가 들고 있는 작은 등
function drawStaff(m,X){const x=X+66+(m.pose==='attack'||m.pose==='cast'?8:0),y=m.y+22-(m.pose==='cast'?12:0);g.save();g.globalAlpha=1-B.dim*.55;glow(x+6,y+12,B.lampT>0?46:26,'255,215,120',.55+.12*Math.sin(G.t/12));g.fillStyle='#7a5230';g.fillRect(x+4,y-8,4,66);g.fillStyle='#3b3550';g.fillRect(x-3,y,18,4);g.fillRect(x-3,y+20,18,4);g.fillStyle='#ffe27a';g.fillRect(x,y+4,12,16);g.fillStyle='#fff8d8';g.fillRect(x+4,y+8,4,9);g.restore();}
