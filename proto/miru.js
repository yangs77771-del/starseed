'use strict';
// ───── 히든 보스 연습장 (허수, 꽝이, 미루, 눈의 여왕) ───── miru.html에서만 쓴다. 게임 파일과 저장은 건드리지 않는다
// 전투의 기본(명령, 스킬, 글자, 그림)은 js/battle.js를 그대로 쓰고, 루미 혼자 싸우기와 거울 영혼만 여기서 바꾼다
function save(){} // 시험판은 저장하지 않는다
const setScene=n=>{G.scene=n;[sceneUpdate,sceneDraw]=n==='battle'?[battleUpdate,battleDraw]:[()=>{},menuDraw];};
// ── 루미 강화 ── 숫자는 여기만 고치면 된다
const LUMI={lv:24,staff:50,awake:1.25,hp:1.5,tp:15,lampTp:8,lampMag:1.3,lampHeal:.07,echo:.5};
// 아빠의 등불(장신구): 쓰러질 공격을 save번 체력 1로 버틴다. 나머지는 미루전에서만 붙는다
const LAMP={save:3,spd:1.1,hp:1.2,atk:1.15};let lampOn=false;
// 허수, 꽝이, 여왕 연습에 쓰려고 원래 전투와 스킬을 바꾸기 전에 챙겨 둔다
const copySkills=()=>Object.fromEntries(Object.entries(SKILLS).map(([k,v])=>[k,{...v}])),useSkills=o=>{for(const k in SKILLS)delete SKILLS[k];Object.assign(SKILLS,o);};
const BASE={skills:copySkills(),runBattle,enemyPhase,doAction,hurt};let PRAC=null;
SKILLS.star.pow=2.4;delete SKILLS.prayer;
Object.assign(SKILLS,{
 rain:{name:'유성우',job:'lumi',lv:1,tp:40,type:'mag',pow:1.2,hits:3,target:'all',fx:'spark',desc:'별을 세 번 쏟아붓는다. 적 전체 공격.'},
 lamp:{name:'별등 켜기',job:'lumi',lv:1,tp:24,type:'buff',buff:'lampOn',target:'party',desc:'3턴 동안 마법 피해 +30%, 턴마다 체력을 조금 회복.'},
 echo:{name:'거울 빛',job:'lumi',lv:1,tp:20,type:'buff',buff:'echoOn',target:'party',desc:'다음 공격 마법이 한 번 더 나간다. (두 번째는 절반)'},
 milky:{name:'은하수',job:'lumi',lv:1,tp:60,type:'mag',pow:4.9,target:'enemy',fx:'boom',desc:'하늘의 강을 통째로 쏟는 필살기.'},
});
// ── 전투 ──
let LAST=null; // 마지막 싸움의 기록
runBattle=async function(ids,opt={}){const st=stats('lumi');st.hp=Math.round(st.hp*LUMI.hp);st.mag=(st.mag+LUMI.staff)*LUMI.awake;const lan=opt.lantern??lampOn;if(lan){st.hp=Math.round(st.hp*LAMP.hp);st.mag*=LAMP.atk;st.atk*=LAMP.atk;}
 B={solo:1,lantern:lan,saves:lan?LAMP.save:0,spd:lan?LAMP.spd:1,practice:opt.practice,party:[{k:'lumi',name:'루미',hp:st.hp,st,x:70,y:120,pose:'idle',t:0,shake:0}],opt:{},foes:[],tp:20,turn:0,fx:[],pops:[],bullets:[],mode:'menu',info:'',buff:{},dim:0,menu:null,cur:null,tgt:null,took:{},hits:0,lampT:0,echo:0};
 const e=ENEMIES.miru,f={id:'miru',e,name:'미루',hp:opt.half?Math.floor(e.hp*.49):e.hp,max:e.hp,mercy:0,poison:0,x:560,y:215,used:{},mood:-1,shake:0,alpha:1,say:''};B.foes=[f];const m=B.party[0];
 setScene('battle');bgm('final');G.fade=1;fadeTo(0,14);await note(opt.half?'미루가 꺼진 등을 안고 서 있다.':'물에 비친 루미, 미루가 나타났다!');
 if(lan){if(!opt.quiet){await note('정체불명의 등불이 덜덜 떨리기 시작한다...');await note('미루: "...그 등불. 아빠 거잖아."');}sfx('level');G.flash=1;G.shake=8;B.evo=1;popup('진화!',{x:m.x+60,y:m.y+20,e:{}},'#ffe27a');await wait(30);await note('정체불명의 등불이 "아빠의 등불"로 진화했다!\n속도, 체력, 공격력이 올랐다!');}
 if(!opt.half&&!opt.quiet)await note('상자가 거울로 나뉜다. 오른쪽 영혼은 좌우가 반대로 움직인다.\n둘 중 하나만 맞아도 아프다!');
 const over=async r=>{LAST={r,turn:B.turn,hits:B.hits,practice:B.practice,deaths:B.deaths||0,hp:Math.max(0,Math.ceil(m.hp)),max:m.st.hp,left:Math.max(0,Math.ceil(f.hp)),mercy:f.mercy};if(r!=='lose'){bgm(null);await fadeTo(1);}return r;};
 while(true){B.turn++;B.buff={};f.lastAct=null;
  if(!B.dark&&(f.hp<f.max/2||f.mercy>=50)){B.dark=1;bgm('final2');sfx('whoosh',.5);G.flash=.6;G.shake=10;f.say='등불... 또 꺼졌어.';await wait(70);f.say='';await note('주위가 깜깜해졌다! 영혼 둘레만 보인다.\n탄에 아슬아슬하게 스치면 불빛이 커진다.');}
  let n;do n=Math.random()*e.moods.length|0;while(n===f.mood);f.mood=n;f.say=pick(e.moods[n].say);
  if(B.turn>1)B.tp=Math.min(100,B.tp+LUMI.tp);if(B.lampT>0){B.tp=Math.min(100,B.tp+LUMI.lampTp);heal(m,Math.round(m.st.hp*LUMI.lampHeal));await wait(20);}
  await commandPhase();if(B.lampT>0)B.lampT--;if(f.gone)return over(f.friend?'friend':'win');
  await enemyPhase();if(m.hp<=0){await wait(30);return over('lose');}}};
const act0=doAction;
doAction=async function(a){const m=a.m,k=a.c===1&&a.k;
 if(k==='lamp'){await act0(a);B.lampT=4;popup('별등!',{x:m.x+50,y:m.y+30,e:{}},'#ffe27a');return;}
 if(k==='echo'){await act0(a);B.echo=1;popup('거울 빛!',{x:m.x+50,y:m.y+30,e:{}},'#9fdcff');return;}
 if(k&&SKILLS[k].type==='mag'){const base=m.st.mag;if(B.lampT>0)m.st.mag=base*LUMI.lampMag;await act0(a);if(B.echo&&foes().length){B.echo=0;m.st.mag*=LUMI.echo;await act0(a);}m.st.mag=base;return;}
 return act0(a);};
// 안 죽는 연습: 쓰러질 공격을 맞으면 한 번 죽은 것으로 세고, 새로 시작한 것처럼 체력을 다시 채운다
const wouldDie=m=>{m.hp=m.st.hp;sfx('lose');G.flash=.5;popup('원래는 죽음!',{x:m.x+80,y:m.y+90,e:{}},'#ff8a8a');};
const pracHud=(hits,deaths)=>{text(`안 죽는 연습  맞은 횟수 ${hits}`,20,300,{small:1,color:'#b9b5d8'});text(`죽었을 횟수 ${deaths}`,300,300,{small:1,color:deaths?'#ff8a8a':'#b9b5d8'});};
hurt=function(b){const m=B.party[0],f=B.foes[0];let d=Math.max(1,Math.round((f.e.atk*(m.pose==='guard'?.6:1)-m.st.def*.5)*rand(.9,1.1)));B.hits++;
 if(d>=m.hp&&B.saves>0){B.saves--;B.held=1;d=Math.max(0,Math.ceil(m.hp)-1);G.flash=.7;sfx('secret');popup('아빠의 등불!',{x:m.x+50,y:m.y+20,e:{}},'#ffe27a');}
 m.hp=Math.max(0,m.hp-d);if(m.hp<=0&&B.practice){wouldDie(m);B.deaths=(B.deaths||0)+1;if(B.lantern)B.saves=LAMP.save;}m.shake=16;B.inv=B.held?90:44;B.held=0;G.shake=5;sfx('hurt');popup(d,{x:m.x+40,y:m.y+60,e:{}},'#ff7a7a');if(m.hp<=0)m.pose='down';};
enemyPhase=miruPhase;
// 화면: 원래 전투 화면 위에 루미의 등불과 상태를 덧그린다
const draw0=battleDraw;
battleDraw=function(){draw0();if(B&&PRAC&&PRAC.safe)pracHud(PRAC.hits,PRAC.deaths);if(!B||!B.solo)return;const m=B.party[0],up=B.cur===m?14:0,a=1-B.dim*.55;if(m.pose!=='down'){const x=m.x+66+up+(m.pose==='attack'||m.pose==='cast'?8:0),y=m.y+22-(m.pose==='cast'?12:0);g.save();g.globalAlpha=a;glow(x+6,y+12,(B.lampT>0?46:26)+(B.evo?12:0),B.evo?'255,150,80':'255,215,120',.55+.12*Math.sin(G.t/12));g.fillStyle='#7a5230';g.fillRect(x+4,y-8,4,66);g.fillStyle='#3b3550';g.fillRect(x-3,y,18,4);g.fillRect(x-3,y+20,18,4);g.fillStyle='#ffe27a';g.fillRect(x,y+4,12,16);g.fillStyle='#fff8d8';g.fillRect(x+4,y+8,4,9);g.restore();}
 const t=[];if(B.lampT>0)t.push([`별등 ${B.lampT}턴`,'#ffe27a']);if(B.echo)t.push(['거울 빛','#9fdcff']);if(B.lantern)t.push([`${B.evo?'아빠의 등불':'정체불명의 등불'} ${B.saves}`,'#ffb3c7']);t.forEach(([s,c],i)=>text(s,20,20+i*24,{small:1,color:c}));if(B.practice)pracHud(B.hits,B.deaths||0);};
// ── 시작 화면 ──
function menuDraw(){const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#071226');q.addColorStop(1,'#1d3a5c');g.fillStyle=q;g.fillRect(0,0,640,480);for(let i=0;i<60;i++){const x=(i*97)%640,y=(i*53+G.t*(3+i%3))%500;g.fillStyle='rgba(150,200,255,.35)';g.fillRect(x,y-10,2,12);}
 g.fillStyle='rgba(190,230,255,.7)';g.fillRect(0,196,640,2);actor('lumi',0,0,280,112,5);g.save();g.globalAlpha=.55;g.translate(0,392);g.scale(1,-1);if(IMG.miru)actor('miru',0,0,280,112+Math.sin(G.t/20)*2,5);g.restore();text('히든 보스 연습장',320,30,{align:'center',size:48,color:'#cfe8ff'});}
// ── 허수, 꽝이, 여왕 연습 ── 그 보스를 만날 무렵의 레벨과 장비로 싸운다. 전투, 탄막, 노래 모두 게임 그대로
const KIT={warrior:['bash','aid','quake','wall','rage'],mage:['aid','fire','ice','storm','meteor'],rogue:['bash','aid','flurry','shadow','thousand']};
const PF={intro:1,crafted:1,smith2:1,lumi:1,dodgeHint:1,atkHint:1,stone1:1,stone2:1,stone3:1,gate:1,tut:'friend',frog:'friend',metLumi:'friend',tengu:'friend',boss:'friend',shade:'friend',ending:1},PF2={...PF,dori:1,ch2:1},PF4={...PF2,scale:'friend',ink:'friend',mung:'friend',gmung:'friend',momMet:1,ch2end:1,ch3:1,ch3end:1,soloend:1,starlit:1,staff:1,grinb:'friend',cam:'friend',jjaeng:'friend',rainy:'friend',duo:'friend',miru:'friend',miruFriend:1,school:1,c4:1,sk4h:1,sk4l:1,sk4d:1,degul:'friend',seori:'friend',queenMet:1,feast:1};
const FIGHTS={
 scare:{lv:14,rank:1,wep:{warrior:'big',mage:'book',rogue:'katana'},enh:5,items:{bread:5,stew:5,candy:3,ward:4,feather:2,talis:2},acc:['cloak','charm'],flags:{lumi:1,dodgeHint:1,atkHint:1},win:'으아, 졌다! 근데 왜 이렇게 신나지?',lose:'히히, 내 턴이 좀 셌지? 또 하자!'},
 gacha:{lv:19,rank:2,wep:{warrior:'hammer',mage:'brush',rogue:'twin'},enh:5,items:{skewer:5,stew:3,tonic:2,feather:2,talis:2},acc:['apron','charm'],flags:PF2,first:'당첨! 당첨! 축하합니다! 상품은... 나야! 꽝! 꽝꽝꽝!',win:'졌는데 왜 당첨된 기분이지?!',lose:'이번엔 네가 꽝! 다음엔 당첨일지도!'},
 hid4:{lv:28,rank:3,wep:{warrior:'icicle',mage:'snowwand',rogue:'skate'},enh:6,items:{potato:4,oden:3,cocoa:2,feather:2,talis:2},acc:['mitts','snowbell'],flags:PF4,first:'쳤냐고. 지금. 내 뒤통수를.',win:'하아... 하아... 천 년 만에 땀났어. 녹는데.',lose:'흥. 차나 마시고 다시 와.'}};
async function realFight(id,job,safe,tries,died){const q=FIGHTS[id],K=KIT[job];
 newRun();Object.assign(G.S,{lv:q.lv,job,ranks:Object.fromEntries([['bash',1],...K.map(k=>[k,q.rank])]),slots:[...K],items:{...q.items},gear:Object.fromEntries(q.acc.map(k=>[k,1])),acc:[...q.acc],weps:[{id:q.wep[job],q:75,enh:q.enh}],nh:{},moon:0,flags:{...q.flags,[tryKey(id)]:tries,...(died?{diedTo:died}:{})}});
 const mine={skills:copySkills(),runBattle,enemyPhase,doAction,hurt,endWin,noHitWin};PRAC={safe,hits:0,deaths:0};useSkills(BASE.skills);({runBattle,enemyPhase,doAction}=BASE);
 hurt=function(b){const old=B.party.map(m=>[m.hp,m.pose]);PRAC.hits++;BASE.hurt(b);if(safe)B.party.forEach((m,i)=>{if(m.hp<=0&&old[i][0]>0){m.pose=old[i][1];PRAC.deaths++;wouldDie(m);}});};
 // 연습이라 경험치, 전리품, 노히트 기록은 없다
 endWin=async()=>{B.mode='act';bgm(null);sfx('win');if(!PRAC.hits&&!B.cheat){sfx('secret');G.flash=.8;await note('노히트! 한 대도 맞지 않았다!\n(연습장이라 기록은 안 남는다. 본편에서도 해 보자!)');}await fadeTo(1);return'win';};
 try{healAll();return await runBattle([id]);}finally{useSkills(mine.skills);({runBattle,enemyPhase,doAction,hurt,endWin,noHitWin}=mine);}}
async function realMenu(id){const q=FIGHTS[id],who=ENEMIES[id].name,js=Object.keys(KIT);const c=await choose([{label:'진짜 싸움',right:'레벨 '+q.lv},{label:'안 죽는 연습'},{label:'뒤로'}],{x:150,y:290,w:340});if(c!==0&&c!==1)return;
 const j=await choose(js.map(k=>({label:JOBS[k].name,desc:JOBS[k].desc})),{x:190,y:270,w:260});if(j<0)return;if(q.first)await say(who,q.first);
 for(let n=0,died;;n++){const r=await realFight(id,js[j],c===1,n,died),t=B.turn,left=Math.max(0,Math.ceil(B.foes[0].hp)),h=PRAC.hits,dd=PRAC.deaths;died=B.lastPat;PRAC=null;let again=false;if(r==='lose'){bgm(null);sfx('lose');again=await gameOver();}B=null;if(again)continue;
  setScene('menu');G.fade=0;bgm('sad');return say(who,`${r==='win'?q.win:q.lose}\n${t}턴, 맞은 횟수 ${h}번`+(c===1?`\n원래였으면 ${dd}번 쓰러졌다.`:'')+(r==='win'?'':`, 남은 체력 ${left}`));}}
const RETRY=['또 왔네. 또 웃으러 왔어?','몇 번을 와도 그 밤이야.','...안 가네. 왜 안 가?','등불은 어차피 꺼지는데.'];
async function menu(){let at=0;for(;;){setScene('menu');G.fade=0;bgm('sad');at=await choose([{label:'허수',right:'1장 히든 보스',color:'#ffd9a0'},{label:'꽝이',right:'2장 히든 보스',color:'#ff9fc0'},{label:'미루',right:'3장 히든 보스',color:'#9fc4ff'},{label:'눈의 여왕',right:'4장 히든 보스',color:'#d8f0ff'}],{x:120,y:290,w:400,cancel:false,start:at});await(at===2?miruMenu():realMenu(['scare','gacha',,'hid4'][at]));}}
async function miruMenu(){let at=0,tries=0;for(;;){setScene('menu');G.fade=0;bgm('sad');const c=at=await choose([{label:'미루 처음부터',right:'레벨 '+LUMI.lv},{label:'미루 2페이즈부터',right:'거울 + 불빛'},{label:'미루 안 죽는 연습',right:'2페이즈까지'},{label:'정체불명의 등불',right:lampOn?'장착함':'없음',color:lampOn?'#ffe27a':null},{label:'설명'},{label:'뒤로'}],{x:120,y:264,w:400,start:at});if(c<0||c===5)return;
  if(c===3){lampOn=!lampOn;sfx(lampOn?'secret':'cancel');if(lampOn)await say('','"정체불명의 등불"을 장착했다!\n쓰러질 공격을 3번까지 체력 1로 버틴다.\n바닥에 닳아서 안 보이는 이름이 새겨져 있다...');continue;}
  if(c===4){await say('루미','나 혼자 싸우는 거야. 마법이 엄청 세졌어!\n턴마다 TP가 15씩 차고, 체력도 1.5배야.');await say('','왼쪽(노란) 영혼을 움직이면 오른쪽(파란) 영혼은 거울처럼 반대로 움직인다.\n둘 다 안 맞게 피하자.');await say('','2페이즈는 깜깜하다. 탄에 스치면 불빛이 커진다.\n마음을 100%까지 열면 특별한 결말이 있다.');continue;}
  for(;;){newRun();if(tries&&c<2)await say('미루',RETRY[Math.min(tries-1,RETRY.length-1)]);else if(c===0){await say('미루','넌 좋겠다. 다 잊고 웃어서.');await say('미루','난 매일 그 밤이야. 네가 두고 갔잖아.');}
   const r=await runBattle(['miru'],{half:c===1,practice:c===2,quiet:tries>0});B=null;if(r==='lose'){tries++;bgm(null);sfx('lose');const l=LAST;const again=await gameOver();if(again)continue;await result(l);break;}
   setScene('menu');G.fade=0;tries=0;if(r==='friend'){bgm('ending');await say('미루','......흐윽. 흐아아앙.');await say('루미','응. 울어도 돼. 나도 울 거야.');await say('루미','이제 자도 돼, 미루. 이불은 같이 덮자.');}else{bgm('sad');await say('','거울이 깨졌다.\n물에는 이제 아무도 비치지 않는다.');await say('루미','이겼다! 하하! ...어라. 왜 하나도 안 슬프지?');}
   await result(LAST);break;}}}
const result=l=>say('',`${{win:'쓰러뜨렸다',friend:'안아 주었다',lose:'졌다'}[l.r]}!  ${l.turn}턴, 맞은 횟수 ${l.hits}번${l.practice?`\n원래였으면 ${l.deaths}번 죽었다.`:''}\n루미 체력 ${l.hp}/${l.max}   미루 체력 ${l.left}, 마음 ${l.mercy}%`);
function newRun(){G.S={lv:LUMI.lv,exp:0,pts:0,gold:0,job:'novice',hp:1,lhp:1,dhp:1,ranks:{},slots:[],items:{stew:3,candy:2,bread:3,feather:2,talis:2},gear:{},acc:[],weps:[{id:'stick',q:50,enh:0}],wep:0,mats:{},books:{},luck:{},uses:{},flags:{lumi:1,dodgeHint:1},kills:0,friends:0};}
loadAll().then(()=>{try{const v=parseFloat(localStorage.getItem('starseed_vol'));if(!isNaN(v))G.vol=v;}catch(e){}makeMiru();newRun();setScene('menu');if(!window.NOAUTO)menu();requestAnimationFrame(loop);}).catch(e=>{g.fillStyle='#fff';g.font='20px sans-serif';g.fillText('불러오기 실패: '+e.message,20,40);});
G.step=async(n=1)=>{for(let i=0;i<n;i++){tick();await null;await null;await null;await null;}};
