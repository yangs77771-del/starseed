'use strict';
// ───── 3장 히든 보스 "미루" 시험판 ───── miru.html에서만 쓴다. 게임 파일과 저장은 건드리지 않는다
// 전투의 기본(명령, 스킬, 글자, 그림)은 js/battle.js를 그대로 쓰고, 루미 혼자 싸우기와 거울 영혼만 여기서 바꾼다
function save(){} // 시험판은 저장하지 않는다
const setScene=n=>{G.scene=n;[sceneUpdate,sceneDraw]=n==='battle'?[battleUpdate,battleDraw]:[()=>{},menuDraw];};
// ── 루미 강화 ── 숫자는 여기만 고치면 된다
const LUMI={lv:24,staff:50,awake:1.25,hp:1.5,tp:15,lampTp:8,lampMag:1.3,lampHeal:.07,echo:.5};
// 아빠의 등불(장신구): 쓰러질 공격을 save번 체력 1로 버틴다. 나머지는 미루전에서만 붙는다
const LAMP={save:3,spd:1.1,hp:1.2,atk:1.15};let lampOn=false;
// 허수 연습에 쓰려고 원래 전투와 스킬을 바꾸기 전에 챙겨 둔다
const copySkills=()=>Object.fromEntries(Object.entries(SKILLS).map(([k,v])=>[k,{...v}])),useSkills=o=>{for(const k in SKILLS)delete SKILLS[k];Object.assign(SKILLS,o);};
const BASE={skills:copySkills(),runBattle,enemyPhase,doAction,hurt};let PRAC=null;
const MIRU_HP=11000,MIRU_ATK=128;
SKILLS.star.pow=2.4;delete SKILLS.prayer;
Object.assign(SKILLS,{
 rain:{name:'유성우',job:'lumi',lv:1,tp:40,type:'mag',pow:1.2,hits:3,target:'all',fx:'spark',desc:'별을 세 번 쏟아붓는다. 적 전체 공격.'},
 lamp:{name:'별등 켜기',job:'lumi',lv:1,tp:24,type:'buff',buff:'lampOn',target:'party',desc:'3턴 동안 마법 피해 +30%, 턴마다 체력을 조금 회복.'},
 echo:{name:'거울 빛',job:'lumi',lv:1,tp:20,type:'buff',buff:'echoOn',target:'party',desc:'다음 공격 마법이 한 번 더 나간다. (두 번째는 절반)'},
 milky:{name:'은하수',job:'lumi',lv:1,tp:60,type:'mag',pow:4.9,target:'enemy',fx:'boom',desc:'하늘의 강을 통째로 쏟는 필살기.'},
});
ENEMIES.miru={name:'미루',img:'miru',one:1,hp:MIRU_HP,atk:MIRU_ATK,def:22,exp:0,gold:0,boss:true,pats:['m_meteor','m_arrows','m_pillars','m_lull','m_shards','m_rain'],pats2:['m_arrows','m_lull','m_rain','m_pillars','m_shards','m_meteor'],look:'물에 비친 루미. 그날 밤을 혼자 다 기억한다.\n꺼진 등을 꼭 안고 있다.',
 moods:[{say:['네가 잠들어서 그래.','왜 잤어? 왜 그날 잤어?'],right:'여섯 살이었다고 하기'},{say:['웃지 마. 웃으면 안 돼.','넌 좋겠다. 다 잊고 웃어서.'],right:'안아 주기'},{say:['등불이 꺼졌어.','켜도 켜도 또 꺼져.'],right:'같이 켜기'},{say:['...아빠는?','아빠 배, 아직 안 보여?'],right:'일지 읽어 주기'}],
 acts:[act('여섯 살이었다고 하기',7,'"우리 그때 여섯 살이었어. 졸린 게 당연해."\n미루의 손이 조금 느슨해진다.'),act('안아 주기',7,'루미는 웃지 않고 미루를 꼭 안았다.\n차갑던 어깨가 조금 따뜻해진다.'),act('같이 켜기',7,'둘이서 젖은 심지에 불을 붙였다.\n아주 잠깐, 불꽃이 살아났다.'),act('일지 읽어 주기',7,'"루미가 잘못한 게 아니다. 별이 지친 거다."\n미루가 그 줄을 몇 번이고 다시 본다.')]};
SPEAK['미루']=()=>'miru';PITCH['미루']=1.05;NAME.miru='미루';
// 미루 그림: 루미를 좌우로 뒤집고 푸르게 바꾼다 (왼쪽 보기와 오른쪽 보기 열도 맞바꾼다)
function makeMiru(){for(const n of['lumi','lumi_face']){const i=IMG[n],c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.imageSmoothingEnabled=false;x.filter='hue-rotate(205deg) saturate(.75) brightness(1.15)';
  if(n==='lumi_face'){x.translate(i.width,0);x.scale(-1,1);x.drawImage(i,0,0);}else for(let k=0;k<4;k++){const from=[0,1,3,2][k];x.save();x.translate(k*16+16,0);x.scale(-1,1);x.drawImage(i,from*16,0,16,i.height,0,0,16,i.height);x.restore();}
  IMG[n.replace('lumi','miru')]=c;}}
// ── 전투 ──
let LAST=null; // 마지막 싸움의 기록
runBattle=async function(ids,opt={}){const st=stats('lumi');st.hp=Math.round(st.hp*LUMI.hp);st.mag=(st.mag+LUMI.staff)*LUMI.awake;const lan=opt.lantern??lampOn;if(lan){st.hp=Math.round(st.hp*LAMP.hp);st.mag*=LAMP.atk;st.atk*=LAMP.atk;}
 B={solo:1,lantern:lan,saves:lan?LAMP.save:0,spd:lan?LAMP.spd:1,practice:opt.practice,party:[{k:'lumi',name:'루미',hp:st.hp,st,x:70,y:120,pose:'idle',t:0,shake:0}],opt:{},foes:[],tp:20,turn:0,fx:[],pops:[],bullets:[],mode:'menu',info:'',buff:{},dim:0,menu:null,cur:null,tgt:null,took:{},hits:0,lampT:0,echo:0};
 const e=ENEMIES.miru,f={id:'miru',e,name:'미루',hp:opt.half?Math.floor(e.hp*.49):e.hp,max:e.hp,mercy:0,poison:0,x:560,y:215,used:{},mood:-1,shake:0,alpha:1,say:''};B.foes=[f];const m=B.party[0];
 setScene('battle');bgm('final');G.fade=1;fadeTo(0,14);await note(opt.half?'미루가 꺼진 등을 안고 서 있다.':'물에 비친 루미, 미루가 나타났다!');
 if(lan){if(!opt.quiet){await note('정체불명의 등불이 덜덜 떨리기 시작한다...');await note('미루: "...그 등불. 아빠 거잖아."');}sfx('level');G.flash=1;G.shake=8;B.evo=1;popup('진화!',{x:m.x+60,y:m.y+20,e:{}},'#ffe27a');await wait(30);await note('정체불명의 등불이 "아빠의 등불"로 진화했다!\n속도, 체력, 공격력이 올랐다!');}
 if(!opt.half&&!opt.quiet)await note('상자가 거울로 나뉜다. 오른쪽 영혼은 좌우가 반대로 움직인다.\n둘 중 하나만 맞아도 아프다!');
 const over=async r=>{LAST={r,turn:B.turn,hits:B.hits,hp:Math.max(0,Math.ceil(m.hp)),max:m.st.hp,left:Math.max(0,Math.ceil(f.hp)),mercy:f.mercy};if(r!=='lose'){bgm(null);await fadeTo(1);}return r;};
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
 if(a.act==='친구가 되기'){await reunion();}
 return act0(a);};
hurt=function(b){const m=B.party[0],f=B.foes[0];let d=Math.max(1,Math.round((f.e.atk*(m.pose==='guard'?.6:1)-m.st.def*.5)*rand(.9,1.1)));B.hits++;
 if(d>=m.hp&&B.practice)d=0;else if(d>=m.hp&&B.saves>0){B.saves--;B.held=1;d=Math.max(0,Math.ceil(m.hp)-1);G.flash=.7;sfx('secret');popup('아빠의 등불!',{x:m.x+50,y:m.y+20,e:{}},'#ffe27a');}
 m.hp=Math.max(0,m.hp-d);m.shake=16;B.inv=B.held?90:44;B.held=0;G.shake=5;sfx('hurt');popup(d,{x:m.x+40,y:m.y+60,e:{}},'#ff7a7a');if(m.hp<=0)m.pose='down';};
// 거울, 어둠, 거울 영혼을 그리는 덮개. 탄 위에 그려진다
const VEIL=document.createElement('canvas');VEIL.width=MBOX.w;VEIL.height=MBOX.h;
const veil=D=>({x:0,y:0,vx:0,vy:0,r:0,life:1e9,top:1,veil:1,hit:()=>99,draw(){const X=MBOX,s=D.s,m=D.m,L=B.lite;
 if(L!=null&&L<400){const c=VEIL.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,X.w,X.h);c.fillStyle='rgba(3,2,14,.95)';c.fillRect(0,0,X.w,X.h);c.globalCompositeOperation='destination-out';for(const q of[s,m]){const r=L+9+Math.sin(G.t/7)*1.5,k=c.createRadialGradient(q.x-X.x,q.y-X.y,L*.86,q.x-X.x,q.y-X.y,r);k.addColorStop(0,'rgba(0,0,0,1)');k.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=k;c.fillRect(0,0,X.w,X.h);}
  g.drawImage(VEIL,X.x,X.y);
  // 어둠 속에서도 예고는 보이고, 탄은 희미하게 반짝인다
  g.save();g.beginPath();g.rect(X.x,X.y,X.w,X.h);g.clip();for(const b of B.bullets){if(b.veil)continue;if(b.lit)b.draw(b);else if(b.t<70||b.t%46<12){g.globalAlpha=.45;g.fillStyle='#a9c8ff';g.fillRect(b.x-3,b.y-3,6,6);g.globalAlpha=1;}}g.restore();}
 g.fillStyle='rgba(190,230,255,.75)';g.fillRect(AX-1,X.y,2,X.h);const y=(G.t*2.2)%(X.h+60)-30;g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<24;i++){const q=X.y+y+i;if(q>X.y&&q<X.y+X.h)g.fillRect(AX-1,q,2,1);}
 if(!(B.inv&&B.inv%8<4)){glow(m.x,m.y,26,'130,190,255',.55);g.fillStyle=B.grz>.15?'#fff':'#6fb4ff';g.beginPath();g.moveTo(m.x,m.y-12);g.lineTo(m.x+8,m.y);g.lineTo(m.x,m.y+12);g.lineTo(m.x-8,m.y);g.fill();g.fillStyle='#eaf5ff';g.fillRect(m.x-2,m.y-3,4,6);}}});
// 불빛에 비치는 물 바닥. 어두운 단계에서만 깔린다 (warm이면 따뜻한 색)
const floor=warm=>({t:0,x:0,y:0,vx:0,vy:0,r:0,life:1e9,veil:1,hit:()=>99,draw(){if(B.lite==null)return;const X=MBOX;g.fillStyle=warm?'#6a4a2c':'#1b2c5c';g.fillRect(X.x,X.y,X.w,X.h);g.fillStyle=warm?'#8a6538':'#26407c';for(let y=0;y<9;y++)for(let x=0;x<8;x++){const w=X.x+((x*42+y*23+Math.sin(G.t/30+y)*6+300)%300);g.fillRect(w,X.y+8+y*19,Math.min(18,X.x+X.w-w),2);}}});
async function openBox(D,warm){B.box={...MBOX};B.soul=D.s;B.bullets=[];B.inv=0;B.took={};B.open=0;B.bullets.push(floor(warm),Object.assign(veil(D),{t:0}));}
async function closeBox(){B.bullets=[];for(let i=0;i<8;i++){B.open=1-(i+1)/8;await wait(1);}B.box=null;for(const m of B.party)if(m.pose==='guard')m.pose='idle';}
enemyPhase=async function(){const f=B.foes[0],dark=!!B.dark;B.mode='dodge';await layer({t:0,update(){if((hit.ok&&this.t>8)||++this.t>75)this.close();}});f.say='';
 const s={x:245,y:163},m={x:395,y:163},ps=dark?f.e.pats2:f.e.pats,p=ps[(B.turn-1)%ps.length],P=MPATS[p],mv=P.mv||1;
 const D={box:MBOX,s,m,hard:dark?1:0,easy:!dark&&B.turn<=2,add:b=>{b.t=0;b.src=f;B.bullets.push(b);}};await openBox(D);B.lite=dark?90:null;B.pat=p;
 await layer({t:0,update(){if(B.open<1){B.open=Math.min(1,B.open+.08);return;}const t=this.t++,v=(held.no?1.5:2.9)*mv*B.spd,dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0),k=dx&&dy?.72:1;
   if(t<P.dur-60)P.tick(t,D);s.moving=m.moving=!!(dx||dy);s.x=clamp(s.x+dx*v*k,MBOX.x+11,AX-11);s.y=clamp(s.y+dy*v*k,MBOX.y+11,MBOX.y+MBOX.h-11);m.x=flip(s.x);m.y=s.y;
   if(B.inv>0)B.inv--;B.grz=(B.grz||0)*.85;if(B.lite!=null)B.lite=Math.max(LMIN,B.lite-.12);
   for(const b of B.bullets){b.t++;if(b.veil)continue;b.x+=b.vx;b.y+=b.vy;b.fn&&b.fn(b);if(b.dead)continue;if(b.t>(b.life||420)||b.x<-60||b.x>700||b.y>330){b.dead=true;continue;}
    const q=z=>b.hit?b.hit(b,z):Math.hypot(b.x-z.x,b.y-z.y)-b.r,d=Math.min(q(s),q(m));
    if(d<4.5){if(!B.inv){hurt(b);if(!b.hit)b.dead=true;}}else if(d<19.5&&!b.gz&&!B.inv){b.gz=1;B.tp=Math.min(100,B.tp+1.5);B.grz=1;if(B.lite!=null)B.lite=Math.min(130,B.lite+7);sfx('graze');}}
   B.bullets=B.bullets.filter(b=>!b.dead);if(!alive().length||t>P.dur)this.close();},
  draw(){if(mv<1&&this.t<150)text('자장가... 졸려서 영혼이 느려진다',320,268,{small:1,align:'center',color:'#d7b8ff'});}});
 await closeBox();B.lite=null;};
// 살려 줄 때: 불이 켜지고, 거울 영혼이 처음으로 똑같이 움직인다
async function reunion(){const f=B.foes[0];B.info='';f.say='';await note('미루: "...정말? 내 잘못, 아니야?"');bgm('sad');B.mode='dodge';const s={x:245,y:163},m={x:395,y:163},D={s,m};await openBox(D,1);B.lite=LMIN;B.dark=1;let go=0;
 await layer({t:0,update(){if(B.open<1){B.open=Math.min(1,B.open+.08);return;}this.t++;const dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0),k=dx&&dy?.72:1;s.x=clamp(s.x+dx*2.4*k,MBOX.x+11,AX-11);s.y=clamp(s.y+dy*2.4*k,MBOX.y+11,MBOX.y+MBOX.h-11);m.x=s.x+150;m.y=s.y;if(dx||dy)go+=1;if(this.t>420)go+=1;B.lite=LMIN+go*1.5;if(go>150){G.flash=1;sfx('secret');this.close();}},
  draw(){text(go<4?'움직여 보자':go<80?'거울 영혼이... 똑같이 움직인다':'불빛이 점점 커진다',320,268,{small:1,align:'center',color:'#ffe9b0'});}});
 await closeBox();B.lite=null;B.info='';}
// 화면: 원래 전투 화면 위에 루미의 등불과 상태를 덧그린다
const draw0=battleDraw;
battleDraw=function(){draw0();if(B&&PRAC&&PRAC.safe)text(`연습 중  맞은 횟수 ${PRAC.hits}`,620,20,{small:1,align:'right',color:'#b9b5d8'});if(!B||!B.solo)return;const m=B.party[0],up=B.cur===m?14:0,a=1-B.dim*.55;if(m.pose!=='down'){const x=m.x+66+up+(m.pose==='attack'||m.pose==='cast'?8:0),y=m.y+22-(m.pose==='cast'?12:0);g.save();g.globalAlpha=a;glow(x+6,y+12,(B.lampT>0?46:26)+(B.evo?12:0),B.evo?'255,150,80':'255,215,120',.55+.12*Math.sin(G.t/12));g.fillStyle='#7a5230';g.fillRect(x+4,y-8,4,66);g.fillStyle='#3b3550';g.fillRect(x-3,y,18,4);g.fillRect(x-3,y+20,18,4);g.fillStyle='#ffe27a';g.fillRect(x,y+4,12,16);g.fillStyle='#fff8d8';g.fillRect(x+4,y+8,4,9);g.restore();}
 const t=[];if(B.lampT>0)t.push([`별등 ${B.lampT}턴`,'#ffe27a']);if(B.echo)t.push(['거울 빛','#9fdcff']);if(B.lantern)t.push([`${B.evo?'아빠의 등불':'정체불명의 등불'} ${B.saves}`,'#ffb3c7']);t.forEach(([s,c],i)=>text(s,20,20+i*24,{small:1,color:c}));if(B.practice)text(`연습 중  맞은 횟수 ${B.hits}`,620,20,{small:1,align:'right',color:'#b9b5d8'});};
// ── 시작 화면 ──
function menuDraw(){const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#071226');q.addColorStop(1,'#1d3a5c');g.fillStyle=q;g.fillRect(0,0,640,480);for(let i=0;i<60;i++){const x=(i*97)%640,y=(i*53+G.t*(3+i%3))%500;g.fillStyle='rgba(150,200,255,.35)';g.fillRect(x,y-10,2,12);}
 g.fillStyle='rgba(190,230,255,.7)';g.fillRect(0,196,640,2);actor('lumi',0,0,280,112,5);g.save();g.globalAlpha=.55;g.translate(0,392);g.scale(1,-1);if(IMG.miru)actor('miru',0,0,280,112+Math.sin(G.t/20)*2,5);g.restore();text('히든 보스 연습장',320,30,{align:'center',size:48,color:'#cfe8ff'});}
// ── 허수 연습 ── 1장 끝 무렵(레벨 14, 하루와 루미)의 진짜 허수전. 전투, 탄막, 노래 모두 게임 그대로
async function scareFight(job,safe,tries){const W={warrior:'big',mage:'book',rogue:'katana'}[job],K={warrior:['bash','aid','quake','wall','rage'],mage:['aid','fire','ice','storm','meteor'],rogue:['bash','aid','flurry','shadow','thousand']}[job];
 newRun();Object.assign(G.S,{lv:14,job,ranks:Object.fromEntries([['bash',1],...K.map(k=>[k,1])]),slots:K,items:{bread:5,stew:5,candy:3,ward:4,feather:2},gear:{cloak:1,charm:1},acc:['cloak','charm'],weps:[{id:W,q:75,enh:5}],flags:{lumi:1,dodgeHint:1,atkHint:1,scareTry:tries}});
 const mine={skills:copySkills(),runBattle,enemyPhase,doAction,hurt};PRAC={safe,hits:0};useSkills(BASE.skills);({runBattle,enemyPhase,doAction}=BASE);
 hurt=function(b){const old=B.party.map(m=>[m.hp,m.pose]);PRAC.hits++;BASE.hurt(b);if(safe)B.party.forEach((m,i)=>{if(m.hp<=0&&old[i][0]>0)[m.hp,m.pose]=old[i];});};
 try{healAll();return await runBattle(['scare']);}finally{useSkills(mine.skills);({runBattle,enemyPhase,doAction,hurt}=mine);}}
async function scareMenu(){const js=['warrior','mage','rogue'];const c=await choose([{label:'진짜 싸움',right:'레벨 14'},{label:'안 죽는 연습'},{label:'뒤로'}],{x:150,y:290,w:340});if(c!==0&&c!==1)return;
 const j=await choose(js.map(k=>({label:JOBS[k].name,desc:JOBS[k].desc})),{x:190,y:270,w:260});if(j<0)return;
 for(let n=0;;n++){const r=await scareFight(js[j],c===1,n),t=B.turn,left=Math.max(0,Math.ceil(B.foes[0].hp)),h=PRAC.hits;PRAC=null;let again=false;if(r==='lose'){bgm(null);sfx('lose');again=await gameOver();}B=null;if(again)continue;
  setScene('menu');G.fade=0;bgm('sad');return say('허수',`${r==='win'?'으아, 졌다! 근데 왜 이렇게 신나지?':'히히, 내 턴이 좀 셌지? 또 하자!'}\n${t}턴, 맞은 횟수 ${h}번`+(r==='win'?'':`, 허수 체력 ${left}`));}}
const RETRY=['또 왔네. 또 웃으러 왔어?','몇 번을 와도 그 밤이야.','...안 가네. 왜 안 가?','등불은 어차피 꺼지는데.'];
async function menu(){let at=0,tries=0;for(;;){setScene('menu');G.fade=0;bgm('sad');const pick1=await choose([{label:'허수 연습',right:'1장 히든 보스',color:'#ffd9a0'},{label:'미루 처음부터',right:'레벨 '+LUMI.lv},{label:'미루 2페이즈부터',right:'거울 + 불빛'},{label:'미루 안 죽는 연습',right:'2페이즈까지'},{label:'정체불명의 등불',right:lampOn?'장착함':'없음',color:lampOn?'#ffe27a':null},{label:'설명'}],{x:120,y:264,w:400,cancel:false,start:at}),c=pick1-1;at=pick1;if(c<0){await scareMenu();continue;}
  if(c===3){lampOn=!lampOn;sfx(lampOn?'secret':'cancel');if(lampOn)await say('','"정체불명의 등불"을 장착했다!\n쓰러질 공격을 3번까지 체력 1로 버틴다.\n바닥에 닳아서 안 보이는 이름이 새겨져 있다...');continue;}
  if(c===4){await say('루미','나 혼자 싸우는 거야. 마법이 엄청 세졌어!\n턴마다 TP가 15씩 차고, 체력도 1.5배야.');await say('','왼쪽(노란) 영혼을 움직이면 오른쪽(파란) 영혼은 거울처럼 반대로 움직인다.\n둘 다 안 맞게 피하자.');await say('','2페이즈는 깜깜하다. 탄에 스치면 불빛이 커진다.\n마음을 100%까지 열면 특별한 결말이 있다.');continue;}
  for(;;){newRun();if(tries&&c<2)await say('미루',RETRY[Math.min(tries-1,RETRY.length-1)]);else if(c===0){await say('미루','넌 좋겠다. 다 잊고 웃어서.');await say('미루','난 매일 그 밤이야. 네가 두고 갔잖아.');}
   const r=await runBattle(['miru'],{half:c===1,practice:c===2,quiet:tries>0});B=null;if(r==='lose'){tries++;bgm(null);sfx('lose');const l=LAST;const again=await gameOver();if(again)continue;await result(l);break;}
   setScene('menu');G.fade=0;tries=0;if(r==='friend'){bgm('ending');await say('미루','......흐윽. 흐아아앙.');await say('루미','응. 울어도 돼. 나도 울 거야.');await say('루미','이제 자도 돼, 미루. 이불은 같이 덮자.');}else{bgm('sad');await say('','거울이 깨졌다.\n물에는 이제 아무도 비치지 않는다.');await say('루미','이겼다! 하하! ...어라. 왜 하나도 안 슬프지?');}
   await result(LAST);break;}}}
const result=l=>say('',`${{win:'쓰러뜨렸다',friend:'안아 주었다',lose:'졌다'}[l.r]}!  ${l.turn}턴, 맞은 횟수 ${l.hits}번\n루미 체력 ${l.hp}/${l.max}   미루 체력 ${l.left}, 마음 ${l.mercy}%`);
function newRun(){G.S={lv:LUMI.lv,exp:0,pts:0,gold:0,job:'novice',hp:1,lhp:1,dhp:1,ranks:{},slots:[],items:{stew:3,candy:2,bread:3},gear:{},acc:[],weps:[{id:'stick',q:50,enh:0}],wep:0,mats:{},books:{},luck:{},uses:{},flags:{lumi:1,dodgeHint:1},kills:0,friends:0};}
loadAll().then(()=>{try{const v=parseFloat(localStorage.getItem('starseed_vol'));if(!isNaN(v))G.vol=v;}catch(e){}makeMiru();newRun();setScene('menu');if(!window.NOAUTO)menu();requestAnimationFrame(loop);}).catch(e=>{g.fillStyle='#fff';g.font='20px sans-serif';g.fillText('불러오기 실패: '+e.message,20,40);});
G.step=async(n=1)=>{for(let i=0;i<n;i++){tick();await null;await null;await null;await null;}};
