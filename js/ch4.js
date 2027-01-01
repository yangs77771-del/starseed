'use strict';
// ───── 4장 「내일이 오지 않는 나라」 앞부분 ───── 여름에 내린 눈 → 옛길 → 눈꽃 마을 → 고드름 동굴 (이야기 뼈대는 docs/chapter4.md)
Object.assign(SPEAK,{이틀:()=>'itl',데굴이:()=>'degul',서리:()=>'seori',똑딱이:()=>'tick',깜빡별:()=>'blinky','눈의 여왕':()=>'queen','꼬마 여왕':()=>'snowq','낚시 아저씨':()=>'eskimo',사냥꾼:()=>'hunter','눈꽃 아이':()=>'snowkid','눈꽃 할머니':()=>'snowgran'});
Object.assign(PITCH,{이틀:.92,데굴이:1.5,서리:.6,똑딱이:1.2,깜빡별:1.35,'눈의 여왕':1.15,'꼬마 여왕':1.6,'낚시 아저씨':.8,사냥꾼:.85,'눈꽃 아이':1.55,'눈꽃 할머니':.95,'도리 엄마':1.05});
Object.assign(WARPS,{oldroad:['눈 내리는 옛길',4,19],snowtown:['눈꽃 마을',21,17],icecave:['고드름 동굴',18,23],palace:['눈의 궁전',18,24],clock4:['멈춘 시계탑',11,27],starfield:['별밭',5,20],firstlake:['처음의 호수',14,21]});
Object.assign(OBJ,{
 sPine:['TilesetNature',8,0,2,2,[0,0,2,2]],sPine2:['TilesetNature',10,0,2,2,[0,0,2,2]],sRound:['TilesetNature',12,0,2,2,[0,0,2,2]],sTree:['TilesetNature',6,18,3,3,[1,2,1,1]],sRock:['TilesetNature',2,12,2,2,[0,0,2,2]],iRock:['TilesetNature',0,12,2,2,[0,0,2,2]],
 sStone:['TilesetNature',4,12,1,1,[0,0,1,1]],sStone2:['TilesetNature',5,12,1,1,[0,0,1,1]],sStone3:['TilesetNature',9,12,1,1,[0,0,1,1]],sBall:['TilesetNature',10,13,1,1],sTuft:['TilesetNature',8,13,1,1],sTuft2:['TilesetNature',9,13,1,1],
 cryB:['TilesetNature',1,14,1,1,[0,0,1,1]],cryP:['TilesetNature',2,14,1,1,[0,0,1,1]],cubeB:['TilesetNature',1,16,1,1,[0,0,1,1]],ore:['TilesetNature',7,16,2,2,[0,0,2,2]],
 igloo:['TilesetHouse',0,11,3,3,[0,1,3,2]],igloo2:['TilesetHouse',3,11,3,3,[0,1,3,2]],igloo3:['TilesetHouse',6,11,3,3,[0,1,3,2]],sPost:['TilesetHouse',8,17,1,2,[0,1,1,1]],bear:['TilesetHouse',1,15,2,3,[0,1,2,2]],fence4:['TilesetHouse',9,15,4,3,[0,1,4,2]],
 table4:['TilesetElement',2,10,3,1,[0,0,3,1]],mail4:['TilesetElement',5,9,1,1,[0,0,1,1]],pile4:['TilesetElement',10,1,1,1,[0,0,1,1]],books4:['TilesetElement',8,7,2,2,[0,0,2,2]],shelf4:['TilesetElement',10,7,2,2,[0,0,2,2]],stove4:['TilesetElement',4,0,1,1,[0,0,1,1]],icol:['TilesetTemple',0,0,1,3,[0,2,1,1]],
});
const inC4=()=>{const F=G.S.flags;return!!F.c4&&!F.itEnd;},timeOn=()=>!!G.S.flags.tick; // 4장 도중인가 / 시간이 다시 흐르는가
const STREE=['sPine','sPine2','sRound'],SSMALL=['sStone','sStone2','sStone3'],SDECO=['sTuft','sTuft2','sTuft','sBall'];
function snowy(m,ice){m.floor=[0,19];m.pathShift=0;m.pathShiftY=ice?14:7;m.plain=1;return m;}
function skySnow(cx,cy,n=70,a=.85,wind=.5,still){g.fillStyle=`rgba(255,255,255,${a})`;const T=still?0:G.t;for(let i=0;i<n;i++){const v=.8+i%4*.45,s=2+i%3,x=((i*97-cx*(.7+i%3*.15)-T*wind*v+Math.sin((still?0:G.t)/50+i)*16)%680+1360)%680-20,y=((T*v+i*61-cy*(.7+i%3*.15))%520+1040)%520-20;g.fillRect(x|0,y|0,s,s);}}
// 문 옆으로 돌아갈 수 있는 빈틈을 돌로 막는다
function shut(m,x,y,w,h,o='sStone'){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const k=j*m.w+i;if(!m.path[k]&&!m.block[k])put(m,o,i,j);}}
// 얼어붙은 연못 (낚시 구멍 하나)
function iceLamp(X,Y){g.globalAlpha=.72;g.fillStyle='#7fb4e4';g.beginPath();g.moveTo(X-34,Y+142);g.lineTo(X-30,Y+20);g.lineTo(X-8,Y-34);g.lineTo(X+22,Y-10);g.lineTo(X+32,Y+50);g.lineTo(X+36,Y+142);g.fill();g.fillStyle='#d4ecfc';g.beginPath();g.moveTo(X-24,Y+130);g.lineTo(X-20,Y+24);g.lineTo(X-6,Y-14);g.lineTo(X-2,Y+130);g.fill();g.globalAlpha=1;}
function icePond(px,py,w,h,cx,cy){const X=px*TS-cx,Y=py*TS-cy;if(X<-w*TS||X>640||Y>480||Y<-h*TS)return;for(let j=0;j<h;j++)for(let i=0;i<w;i++)g.drawImage(IMG.TilesetFloor,0,19*16,16,16,X+i*TS,Y+j*TS,TS,TS);g.fillStyle='#8fb0d0';g.beginPath();g.roundRect(X+10,Y+10,TS*w-20,TS*h-20,50);g.fill();g.fillStyle='#bfe0f4';g.beginPath();g.roundRect(X+16,Y+16,TS*w-32,TS*h-36,44);g.fill();g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<w-1;i++)g.fillRect(X+40+i*46,Y+40+(i*37)%(h*TS-90),30,4);g.fillStyle='#2a4a78';g.beginPath();g.ellipse(X+w*TS-62,Y+70,24,14,0,0,7);g.fill();}
const nightTint=c=>{g.fillStyle=c;g.fillRect(0,0,640,480);};
// 살려 주면 'friend', 쓰러뜨리면 'win'. 이야기 플래그 이름은 보스 id와 같다
async function bossGo(id){healAll();sfx('heal');if(await startBattle([id])!=='win')return false;const F=G.S.flags;F[id]=who();F['try_'+id]=0;delete M.boss;return true;}
const standBy=(...q)=>{P.trail=P.trail.map((_,i)=>[P.x+(i<20?q[0]:q[1])*TS,P.y+(q[2]||0)*TS,P.dir]);}; // 루미와 도리를 양옆에 세운다

// ───── 1. 여름에 내린 눈 ─────
{const old=MAPS.village;MAPS.village=()=>{const F=G.S.flags;if(!F.c4)return old();const m=old(),sn=inC4();
  if(sn){snowy(m);m.bgm='snow';const T={round:'sRound',pine:'sPine',tree:'sTree',pinkTree:'sTree',bush:'sStone2',fern:'sStone'};m.objs=m.objs.filter(o=>!['flower','flower2','flower3','grass'].includes(o.n));for(const o of m.objs)if(T[o.n])o.n=T[o.n];m.ground=(x,y)=>icePond(4,13,6,5,x,y);
   m.sky=(x,y)=>{const p=m.objs.find(o=>o.n==='pillar');if(p)iceLamp(p.x*TS-x+24,p.y*TS-y);skySnow(x,y,64,.85);};}
  // 북쪽 옛길: 별등에서 똑바로 위로
  for(let y=0;y<3;y++)for(let x=14;x<16;x++)m.block[y*30+x]=0;m.objs=m.objs.filter(o=>{const q=OBJ[o.n];return!(o.y<3&&o.x+q[3]>14&&o.x<16);});paint(m,'path',14,0,2,8);
  // 비켜난 나무 옆의 빈틈을 막는다
  for(const x of[13,16])for(let y=0;y<2;y++)if(!m.objs.some(o=>{const q=OBJ[o.n];return q[5]&&o.x<=x&&o.x+q[3]>x&&o.y<=y&&o.y+q[4]>y;}))put(m,sn?'sStone2':'bush',x,y);
  m.exits.push({x:14,y:0,w:2,h:1,to:'oldroad',tx:4,ty:20,dir:1,half:1});return m;};}
const V4={elder:[['발자국은 북쪽 옛길로 나 있더구나.\n...따뜻하게 입고 가거라.','옛길 끝에는 눈꽃 마을이 있단다.\n아니, 있었단다. ...아니다. 있단다.','이 나이가 되면 눈이 오면 무릎이 먼저 알지.\n그날도 그랬어. 비가 오기 전에.']],inn:[['여름 이불을 막 꺼냈는데! 도로 넣었지 뭐야.','하루야, 아까 왜 인사도 안 하고 갔니?\n울고 있어서 붙잡지도 못했어.']],kid:[['눈사람 만들자! 여름 눈사람은 처음이야!','아까 그 하루는 안 놀아 준대. "내일도 못 놀아" 그랬어.\n...내일이 안 온대. 그게 무슨 말이야?']],master:[['눈밭에서의 수련이라! 발이 시리군!\n이것도 수련이다! ...하루야, 양말 있나?']]};
{const wrap=(name,who,k)=>{const old=window[name];window[name]=async function(...a){if(!inC4())return old(...a);await say(who,pick(V4[k][0]));if(k==='inn'){healAll();sfx('heal');await say('','체력이 모두 회복되었다.');}};};
 wrap('elderTalk','촌장','elder');wrap('innTalk','여관주인','inn');wrap('kidTalk','꼬마','kid');wrap('masterTalk','스승','master');}
// 별등을 살피면 4장이 시작된다 (story.js의 lampTalk이 부른다)
async function ch4Lamp(){const F=G.S.flags;if(F.c4){await say('','별등이 통째로 얼어붙었다. 안쪽이 텅 비었다.\n받침돌에 작은 발자국이 나 있다.');return true;}
 if(F.solo||!F.dori)return false;await ch4Start();return true;}
async function ch4Start(){const F=G.S.flags;P.dir=1;await say('','별등을 올려다봤다.');await wait(30);
 if(!F.school){await say('','...이상하다. 별빛이 두 개로 보인다.\n눈꺼풀이 무겁다.');await say('루미','하루? 하루, 왜 그래?');bgm(null);await fadeTo(1,60);F.dream=1;enterMap('school',9,6,1);await fadeTo(0,50);return schoolStart();}
 await snowStart();}
// 꿈에서 깬다 (예전 저장으로 이어 하는 사람)
async function ch4Wake(){const F=G.S.flags;G.fade=1;enterMap('village',14,12,1);M.title=0;standBy(-1,1,.3);bgm('sad');await wait(30);await fadeTo(0,50);await say('도리','우와. 서서 자는 사람 처음 봤어.');await say('루미','하루! 괜찮아? 불러도 대답을 안 해서...');await say('하루','...학교 꿈을 꿨어.');await say('루미','학교? 그게 뭐야?');await wait(30);await say('하루','...몰라. 처음 듣는 말인데, 입에서 나왔어.');await say('하루','비가 오고 있었어. 나 혼자였고.\n거울이 있었는데, 거울 속의 내가...');await wait(40);await say('하루','......먼저 웃었어.');await snowStart();}
async function snowStart(){const F=G.S.flags;await wait(20);await say('','툭.\n콧등에 차가운 것이 닿았다.');await say('도리','......눈이다.');await say('루미','에이, 지금 여름인데. ...진짜네?');sfx('spirit',.5);G.shake=6;await say('','쩌적, 쩌저적.\n별등이 밑에서부터 얼어붙는다.');sfx('impact',.6);G.flash=1.3;G.shake=14;F.c4=1;
 enterMap('village',14,12,1);M.title=0;standBy(-1,1,.3);await wait(40);await say('루미','별씨앗이... 없어! 방금까지 있었는데!');await wait(20);
 await say('꼬마','하루! 아까 왜 그냥 갔어? 내가 세 번이나 불렀는데!');await say('하루','나 지금 왔는데.');await say('꼬마','아니야! 별등에서 별 꺼내서, 저쪽으로 갔잖아.');await wait(30);await say('꼬마','...울면서.');await wait(40);
 await say('도리','하루. 이 발자국에 발 대 봐.');await say('','눈 위에 찍힌 작은 발자국. 하루가 발을 올렸다.\n......꼭 맞는다.');await say('루미','말도 안 돼. 하루는 계속 우리랑 있었잖아!');await say('도리','장부 서명. "안 웃는 하루". 우물에서 본 얼굴.\n...진짜 있네. 하루가 한 명 더.');await wait(30);
 await say('촌장','......왔구나.');await say('하루','네? 누가요?');await say('촌장','응? 아, 눈이. 눈이 왔다는 말이다. 허허.');await wait(40);await say('촌장','발자국은 북쪽 옛길로 나 있구나.\n하루야. 그 아이를 만나거든.');await say('촌장','...화내지 말아 다오.');await say('루미','촌장님, 뭔가 아시는 거죠?');await say('촌장','늙은이가 아는 건 하나뿐이란다.\n비 오는 날에는, 우산을 챙겨 줬어야 했다는 거.');
 await layer({t:0,update(){if(++this.t>150&&hit.ok)this.close();},draw(){g.fillStyle='#0a1430';g.fillRect(0,0,640,480);skySnow(0,0,110,.8);const a=clamp(this.t/40,0,1);g.globalAlpha=a;text('4장',320,170,{align:'center',color:'#bcd8ff'});text('내일이 오지 않는 나라',320,210,{align:'center',size:36,color:'#fff'});g.globalAlpha=1;if(this.t>150)text('확인',600,440,{small:1,align:'right',color:'#8fb4e8'});}});save();}

// ───── 2. 눈 내리는 옛길 ─────
MAPS.oldroad=()=>{const m=snowy(newMap(42,24)),F=G.S.flags;m.name='눈 내리는 옛길';m.bgm='snow';
 const rs=[[4,6,2,18],[4,6,14,2],[16,6,2,12],[16,16,13,2],[27,5,2,13],[27,5,13,2]],cl=[[3,10,9,8],[8,4,9,6],[13,11,8,8],[22,12,9,8],[24,3,8,8],[33,3,7,7]];rs.forEach(q=>paint(m,'path',...q));
 put(m,'saveStatue',8,17);put(m,'sPost',7,20);put(m,'cart',36,7);put(m,'sTree',9,11);
 wild(m,401,rs,cl,STREE,SSMALL,SDECO);
 if(!F.foot4)shut(m,20,11,20,1);
 m.foes=[[['flurry'],9,13],[['slush'],12,8],[['flurry','slush'],18,13],[['flurry','flurry'],24,14],[['slush','slush'],29,10]];
 m.chests=[{id:'o1',x:11,y:4,item:'rainsoup',n:3},{id:'o2',x:13,y:18,gold:500},{id:'o3',x:30,y:18,item:'tonic',n:4},{id:'o4',x:24,y:4,item:'ward',n:3}];
 m.spots=[{x:8,y:18,w:2,h:1,run:saveTalk},{x:7,y:20,w:1,h:2,run:()=>say('','→ 눈꽃 마을. 걸어서 사흘, 썰매로 삼 분.\n(썰매는 하나뿐. 쓰고 나서 제자리에!)')},{x:36,y:7,w:2,h:2,run:sledTalk}];
 if(!F.road4)m.boss={id:'lumi',x:1,y:1,hide:1,zone:[4,16,2,2],run:roadScene};
 if(!F.foot4)m.door={x:27,y:11,w:2,h:1,hide:1,run:footTalk};
 m.ground=(cx,cy)=>{if(!inC4())return;g.fillStyle='rgba(90,130,180,.5)';const L=[[4.6,21],[4.6,18],[4.6,15],[4.6,12],[4.6,9],[7,6.6],[10,6.6],[13,6.6],[16.6,9],[16.6,12],[16.6,15],[20,16.6],[23,16.6],[26,16.6]];for(const[x,y]of L)for(let i=0;i<3;i++){const v=y%1!==0&&x!==4.6&&x!==16.6;const X=(x+(v?i*.8:i%2*.3))*TS-cx,Y=(y+(v?i%2*.25:-i*.8))*TS-cy;g.beginPath();g.ellipse(X+10,Y+20,v?6:4,v?4:6,0,0,7);g.fill();}};
 m.sky=(x,y)=>skySnow(x,y,90,.9,1.1);m.exits=[{x:4,y:23,w:2,h:1,to:'village',tx:14,ty:2,dir:0,half:1}];return m;};
async function roadScene(){const F=G.S.flags;F.road4=1;delete M.boss;await say('도리','북쪽에 길이 있었어? 마을 지도엔 없던데.');await say('루미','발자국이 이어져 있어. 한 사람 거야.');await wait(20);await say('도리','있지. 계속 "안 웃는 하루", "또 다른 하루" 하니까 헷갈려.\n이름을 붙이자.');await say('루미','이름?');await say('도리','하루가 하나 더 있으니까... 하루 더하기 하루는?');await wait(30);await say('도리','이틀!');await wait(30);await say('루미','......도리야.');await say('하루','...좋은데?');await say('루미','좋아?!');await say('도리','봐. 본인이 좋대.');save();}
async function footTalk(){const F=G.S.flags;if(!F.footSeen){F.footSeen=1;await say('','길이 끊겼다. 눈 위에 발자국이 네 갈래로 흩어져 있다.\n일부러 헷갈리게 만든 것 같다.');await say('도리','따라오지 말라는 거네. 그럼 더 따라가야지!');await say('루미','하루 발자국이랑 똑같은 걸 찾으면 돼. 걸음 폭이랑 모양을 잘 봐!');}
 if(!await footPuzzle())return say('도리','눈이 더 쌓이기 전에 다시 보자.');F.foot4=1;openDoor();await say('','진짜 발자국을 찾았다. 나무 뒤로 좁은 길이 이어진다.');await say('루미','...이 발자국, 여기서 한참 서 있었어.\n뒤를 돌아본 것 같아.');save();}
async function sledTalk(){const F=G.S.flags;if(!F.sled){await say('','낡은 썰매다. 손잡이에 이름이 새겨져 있다. "모두의 것"');await say('도리','내가 앞! 내가 앞에 탈래!');await say('루미','도리가 앞에 앉으면 앞이 안 보여...');await say('하루','내가 앞. 둘은 꽉 잡아.');}
 const c=await choose([{label:'아직'},{label:'썰매를 탄다!',desc:'좌우로 바위를 피하고, 별빛을 줍고, 언덕에서는 확인으로 점프!'}],{x:170,y:180,w:320});if(c!==1)return;await fadeTo(1);const first=!F.sled,r=await sledGame(first);const gd=first?r.got*25:Math.max(0,r.got-(F.sledBest||0))*25;G.S.gold+=gd;F.sledBest=Math.max(F.sledBest||0,r.got);F.sled=1;await fadeTo(1);enterMap('snowtown',20,25,1);await fadeTo(0);
 await say('',`별빛 ${r.got}개를 주웠다! ${gd?`골드 ${gd}.`:'골드는 기록을 깨야 나온다.'}\n${r.bump?`${r.bump}번 넘어졌다.`:'한 번도 안 넘어졌다!'}`);if(first){await say('도리',r.bump>3?'...엉덩이가 네 조각 났어.':'한 번 더! 한 번 더 타자!');await townScene();}save();}
// 썰매: 길이 멀리서 다가온다 (가짜 3차원)
function sledGame(first){const CAP=first?[[30,'도리','간다아아아!'],[260,'루미','하루, 바위! 바위!!'],[520,'도리','저 언덕! 확인 눌러서 뛰어!'],[820,'루미','눈사람이 손을 흔들었어. ...어? 눈사람이?'],[1120,'루미','저기 봐. 마을이야. 불이 켜져 있어!'],[1330,'하루','...근데 연기가, 안 움직여.']]:[];
 bgm('snow');G.fade=1;fadeTo(0,20);const ob=[],END=1500,bend=t=>Math.sin(t/190)*.9+Math.sin(t/83)*.35;
 return layer({noTap:1,t:0,x:0,vx:0,h:0,vh:0,got:0,bump:0,inv:0,update(){const t=++this.t,sp=.0125+Math.min(.006,t/200000);if(this.h<=0){if(held.left)this.vx-=.0042;if(held.right)this.vx+=.0042;}this.vx=(this.vx-bend(t)*.0009)*.93;this.x=clamp(this.x+this.vx,-1,1);if(this.inv)this.inv--;
   if(this.h>0||this.vh>0){this.h+=this.vh;this.vh-=.55;if(this.h<=0){this.h=0;this.vh=0;sfx('impact',1.6);G.shake=4;}}else if(hit.ok){this.vh=5.4;sfx('whoosh',1.5);}
   if(t<END-120){if(t%30===0){const k=Math.random();ob.push({z:1,x:t%90===0?this.x:rand(-.9,.9),k:k<.62?'rock':k<.8?'man':'ramp'});}if(t%64===20){const x=rand(-.8,.8);for(let i=0;i<4;i++)ob.push({z:1+i*.07,x:x+Math.sin(i)*.08,k:'star',hi:t%128===20&&i>0&&i<3});}}
   for(const o of ob){const z0=o.z;o.z-=sp;if(z0>.1&&o.z<=.1){const d=Math.abs(o.x-this.x);if(o.k==='star'){if(d<.2){o.on=1;this.got++;sfx('coin',1+this.got*.012);}}else if(o.k==='ramp'){if(d<.24&&this.h<=2){this.vh=8.2;sfx('power',1.5);this.got+=2;G.flash=.15;}}else if(d<.17&&this.h<14&&!this.inv){this.inv=60;this.bump++;this.got=Math.max(0,this.got-2);G.shake=10;sfx('impact',1.1);this.vx=(this.x-o.x>0?1:-1)*.045;}}}
   for(let i=ob.length-1;i>=0;i--)if(ob[i].z<.02||ob[i].on)ob.splice(i,1);if(t>END)this.close({got:this.got,bump:this.bump});},
  draw(){const t=this.t,HY=170,b=bend(t),q=g.createLinearGradient(0,0,0,HY);q.addColorStop(0,'#6f8fc0');q.addColorStop(1,'#d8e6f6');g.fillStyle=q;g.fillRect(0,0,640,HY);
   for(let i=0;i<9;i++){const x=((i*97-b*60-this.x*30)%760+760)%760-60;g.fillStyle=i%2?'#a8bedc':'#b9cce6';g.beginPath();g.moveTo(x-90,HY);g.lineTo(x,HY-50-i%3*26);g.lineTo(x+90,HY);g.fill();g.fillStyle='#f4f9ff';g.beginPath();g.moveTo(x-22,HY-(38+i%3*20));g.lineTo(x,HY-50-i%3*26);g.lineTo(x+22,HY-(38+i%3*20));g.fill();}
   if(t>950){const k=clamp((t-950)/500,0,1),X=320-b*50;g.globalAlpha=k;for(let i=0;i<5;i++){g.fillStyle='#f4f9ff';g.beginPath();g.arc(X-50+i*25,HY+2,9+k*5,Math.PI,0);g.fill();g.fillStyle='#ffd866';g.fillRect(X-53+i*25,HY-6,5,6);}g.globalAlpha=1;}
   const pt=(x,z)=>{const k=1/(1+z*9),y=HY+310*k*1.05;return[320+(x-this.x*.75)*430*k*1.1+b*(1-k)*(1-k)*150*-1,y,k];};
   g.fillStyle='#e8f0fa';g.fillRect(0,HY,640,480-HY);
   for(let i=22;i>=0;i--){const z=i/22,off=(t*.0125*22)%1,z1=Math.max(0,(i-off)/22),z2=Math.max(0,(i+1-off)/22),A=pt(-1.15,z1),A2=pt(1.15,z1),C=pt(1.15,z2),C2=pt(-1.15,z2);g.fillStyle=(i+(t*.0125*22|0))%2?'#cfdff2':'#dbe8f7';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(A2[0],A2[1]);g.lineTo(C[0],C[1]);g.lineTo(C2[0],C2[1]);g.fill();if((i+(t*.0125*22|0))%3===0)for(const s of[-1.5,1.5]){const T=pt(s,z1),k=T[2]*5.5;g.drawImage(IMG.TilesetNature,8*16,0,32,32,T[0]-16*k,T[1]-30*k,32*k,32*k);}}
   for(const o of[...ob].sort((a,b)=>b.z-a.z)){if(o.z>1)continue;const[x,y,k]=pt(o.x,o.z),s=k*3.6;if(o.k==='rock')g.drawImage(IMG.TilesetNature,2*16,12*16,32,32,x-16*s,y-27*s,32*s,32*s);else if(o.k==='man')g.drawImage(IMG.degul,0,0,60,60,x-14*s,y-26*s,28*s,28*s);else if(o.k==='ramp'){g.fillStyle='#8fb4e0';g.beginPath();g.moveTo(x-22*s,y);g.lineTo(x+22*s,y);g.lineTo(x+18*s,y-12*s);g.lineTo(x-18*s,y-12*s);g.fill();g.fillStyle='#fff';g.fillRect(x-18*s,y-13*s,36*s,3*s);text('▲',x,y-11*s,{align:'center',size:Math.max(8,10*s|0),color:'#ff9a5a'});}else{glow(x,y-14*s,16*s,'255,226,120',.6);star(x,y-14*s,6*s,'#ffe27a');}}
   const X=320+this.x*430*.25*.6+this.vx*300,Y=420-this.h*1.5;g.fillStyle='rgba(40,60,110,.28)';g.beginPath();g.ellipse(X,440,62,12,0,0,7);g.fill();g.save();g.translate(X,Y);g.rotate(this.vx*5);if(!this.inv||t%6<4){g.fillStyle='#7a4a2a';g.fillRect(-50,14,100,9);g.fillStyle='#c8803c';g.fillRect(-46,4,92,11);g.fillStyle='#e8f0ff';g.fillRect(-56,22,112,4);actor('dori',1,0,-52,-52,3.6);actor('lumi',1,0,-6,-52,3.6);actor(imgOf('hero'),1,0,-30,-42,3.8);}g.restore();
   skySnow(0,0,60,.9,b*3);box(14,14,150,44);star(38,36,9,'#ffe27a');text('x '+this.got,56,24);bar(200,30,240,8,t/END,'#9fdcff');for(const[a,w,s]of CAP)if(t>=a&&t<a+190){box(110,70,420,64);text(w,130,80,{small:1,color:'#ffd866'});text(s,130,102,{small:1});}
   if(t<150&&first)text('← → 로 움직이고, 확인으로 점프',320,300,{align:'center',small:1,color:'#4a6aa0',shadow:'#fff'});}});}

// ───── 3. 눈꽃 마을 ─────
MAPS.snowtown=()=>{const m=snowy(newMap(42,28)),F=G.S.flags,on=timeOn();m.name='눈꽃 마을';m.bgm='snowtown';
 const rs=[[20,0,2,28],[6,14,34,2],[9,8,2,7],[31,8,2,7]],cl=[[5,6,32,13],[12,18,18,7]];rs.forEach(q=>paint(m,'path',...q));
 put(m,'igloo',7,5);put(m,'igloo3',13,6);put(m,'igloo2',25,6);put(m,'igloo',30,5);put(m,'saveStatue',23,16);put(m,'sPost',18,12);put(m,'sPost',23,12);put(m,'fishTub',9,17);put(m,'stove4',16,17);put(m,'cart',27,11);put(m,'anvil',13,17);put(m,'bear',33,11);
 paint(m,'water',6,20,6,4);wild(m,409,rs,cl,STREE,SSMALL,SDECO);shut(m,37,8,2,12);
 const N=(img,x,y,run)=>m.npcs.push({img,x,y,run}),fz=k=>on?k:k+'i';
 N(fz('eskimo'),12,19,()=>townTalk('eskimo'));N(fz('hunter'),29,9,()=>townTalk('hunter'));N(fz('snowkid'),17,20,()=>townTalk('snowkid'));N(fz('snowgran'),10,9,()=>townTalk('snowgran'));
 N('shop',26,13,()=>shop4());N('smith',14,18,()=>smithTalk(4));
 if(F.degul==='friend')m.npcs.push({sheet:'degul',x:25,y:20,big:true,run:degulChat});
 if(F.hid4||F.feast&&on)N('snowq',17,10,queenKid);
 m.foes=F.degul?[]:[[['slush'],33,17]];
 m.chests=[{id:'t1',x:35,y:16,item:'potato',n:3},{id:'t2',x:6,y:11,gold:600},{id:'t3',x:27,y:23,item:'oden',n:3}];
 m.spots=[{x:23,y:17,w:2,h:1,run:saveTalk},{x:13,y:17,w:1,h:1,run:()=>smithTalk(4)},{x:16,y:17,w:1,h:1,run:()=>say('',on?'냄비에서 김이 모락모락 난다. 어묵 냄새다.':'냄비 위의 김이 그대로 멈춰 있다.\n손으로 만지니 솜사탕 같다.')},{x:33,y:12,w:2,h:2,run:()=>say('','곰 석상이다. 목도리를 두르고 있다.\n"눈꽃 마을. 내일 또 만나요."')}];
 if(!F.degul){m.boss={id:'degul',x:21,y:4,zone:[17,5,8,2],run:degulScene};}
 m.ground=(cx,cy)=>icePond(6,20,6,4,cx,cy);m.sky=(x,y)=>{skySnow(x,y,80,.9,.4,!on);if(!on)nightTint('rgba(110,150,220,.13)');};
 m.exits=[{x:20,y:0,w:2,h:2,to:'icecave',tx:18,ty:24,dir:1,half:1},{x:20,y:27,w:2,h:1,to:'oldroad',tx:35,ty:8,dir:2},{x:39,y:14,w:3,h:2,to:'clock4',tx:10,ty:28,dir:1,half:1}];
 paint(m,'path',20,0,2,2);if(!F.feast)m.door={x:38,y:14,w:1,h:2,hide:1,run:()=>say('',F.degul?'동쪽은 시계탑. 커다란 얼음 자물쇠가 걸려 있다.\n눈송이 모양 열쇠 구멍이 있다.':'동쪽은 시계탑이다. 바늘이 11시 59분에 멈춰 있다.\n얼음 자물쇠가 걸려 있다.')};return m;};

async function townScene(){await say('루미','안녕하세요! 저희 썰매 타고 왔는데요!');await wait(50);await say('루미','...저기요?');await say('','아무도 대답하지 않는다. 아무도 움직이지 않는다.\n내리던 눈이 공중에 멈춰 있다.');await say('도리','얼었어? ...아니, 안 차가워. 그냥, 멈췄어.');await say('하루','시계탑. 11시 59분이야.');await say('루미','사람들이 다 말하다가 멈춘 것 같아. 입 모양을 봐.');save();}
// 멈춘 사람들은 하다 만 말을 물고 있다. 시계가 돌면 끝까지 말한다
const TOWN={eskimo:['낚시 아저씨','"그럼 내일 또-"','또 보자고! 이제야 말했네. 턱이 다 아파.',['얼음낚시는 기다리는 게 반이야. 난 천 년 기다렸으니 고수지.','옆집 사냥꾼이 나한테 사과하더라고. 천 년 묵은 사과라 시큼했어.']],hunter:['사냥꾼','"내일은 꼭 사과-"','사과할게! 낚싯대 부러뜨린 거 나야!! ...후. 천 년 동안 목에 걸려 있었어.',['진작 말할걸. 말하는 데 삼 초 걸리더라.','오늘은 새 낚싯대를 깎고 있어. 내일 줄 거야. 내일!']],snowkid:['눈꽃 아이','"내일 또 놀-"','놀자! 데굴이랑! ...어라, 내 신발 작아졌나? 아니네.',['내일이 됐어! 진짜로 내일이 됐어!','눈덩이 몸통만 만들어 놨는데. 팔도 달아 줘야 해!']],snowgran:['눈꽃 할머니','"내일이면 우리 딸이-"','온단다. ...온단다! 아이고, 청소! 청소해야지!',['딸이 오면 어묵탕을 끓여 줄 거야. 천 년 끓여서 국물이 진해.','기다리는 동안은 안 늙는다더니, 진짜였네. 호호.']]};
async function townTalk(k){const F=G.S.flags,[n,a,b,after]=TOWN[k];if(timeOn())return say(n,pick(after)+(k==='snowkid'&&F.degul==='win'?'\n...근데 데굴이가 안 보여. 어디 갔어?':''));await say('',`${n}가(이) 입을 벌린 채 멈춰 있다.`.replace('가(이)',jong(n)?'이':'가'));await say(n,a);if(!F['tw_'+k]){F['tw_'+k]=1;const c=Object.keys(TOWN).filter(q=>F['tw_'+q]).length;if(c===1)await say('도리','말이 중간에 잘렸어. 뒷말은 어디 갔지?');if(c===4){await say('루미','네 명 다 "내일"에서 멈췄어.');await say('하루','내일이... 안 왔으니까.');await say('도리','천 년 동안 "내일 또"만 말하고 있는 거야? 으, 나 방금 소름.');}save();}}
async function shop4(){const F=G.S.flags;if(!F.shop4){F.shop4=1;await say('상인','어, 하루 씨! 여기까지 배달 왔다가 큰일 날 뻔했어요!\n어제 왔는데... 그 어제가 며칠 전인지 모르겠어요!');await say('상인','배도 안 고프고 수염도 안 자라요. 장사는 되냐고요?\n손님이 다 얼어 있는데 되겠어요?!');}return shopTalk(4);}
async function degulScene(){const F=G.S.flags;P.dir=1;if(!F.degulSeen){F.degulSeen=1;await say('','북쪽 길 한가운데에 커다란 눈덩이가 있다.\n...눈덩이가 이쪽을 봤다.');await say('데굴이','움직였다.');await say('데굴이','너희, 방금 움직였다!! 움직이는 애들이다!!');sfx('impact',.8);G.shake=10;await say('도리','우와, 말하는 눈덩이다!');await say('데굴이','나는 데굴이! 애들이 굴리다가 갔어. "내일 또 놀자!" 그랬어.\n그래서 기다렸어. 내일이 올 때까지!');await say('루미','얼마나 기다렸는데?');await say('데굴이','한 밤도 안 잤어! 밤이 안 와서!');await wait(40);await say('데굴이','근데 이제 너희가 왔으니까, 내일이 온 거지? 그치?\n그럼 놀자! 지금! 여기서! 끝날 때까지!!');}else await say('데굴이',pick(['또 왔다! 또 놀자!','아까 거 이어서! 아까 거 이어서!','도망 안 갔네! 최고다!']));
 if(!await bossGo('degul'))return;bgm('snowtown');if(F.degul==='friend'){M.npcs.push({sheet:'degul',x:25,y:20,big:true,run:degulChat});paint(M,'block',24,20,2,1);await say('데굴이','하아, 하아. 다 놀았다. 나 이렇게 오래 논 거 처음이야.');await say('데굴이','있잖아. "내일 또"는, 진짜로 또 온다는 말이야?');await choose([{label:'응. 진짜야.'},{label:'못 오는 날도 있어. 그래도 하는 말이야.'}],{x:120,y:190,w:400,cancel:false}).then(c=>c?say('데굴이','...그래도 해 주는 말이구나. 그럼 더 좋은 말이네.'):say('데굴이','헤헤. 그럼 또 기다릴 수 있어. 이번엔 안 심심하게.'));await say('데굴이','북쪽 동굴로 가는 거지? 아까 너랑 똑같은 애가 지나갔어.\n같이 놀자니까, 고개만 저었어.');}
 else{await say('','눈덩이가 부서졌다. 단추 눈 두 개가 눈 속으로 떨어졌다.');await say('데굴이','...재밌었다. 내일 또......');await wait(60);await say('','뒷말은, 아무도 듣지 못했다.');await say('도리','......놀자고 한 것뿐인데.');}
 await say('도리','북쪽 동굴... 들어가자. 발자국도 저기로 이어져.');save();}
async function degulChat(){const F=G.S.flags;await say('데굴이',timeOn()?pick(['애들이 팔 달아 줬어! 이제 네 개야! 너무 많아!','애들 재우고 왔어. 내일 또 놀기로 했어. 진짜 내일!']):pick(['팔이 있으니까 손을 흔들 수 있어! 봐! 안녕! 안녕!','다음엔 다리도 달아 줘. 두 개쯤?']));const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:'연습 시합. 져도 잃는 것이 없다.'}],{x:330,y:150,w:290});if(c===1){const r=await rematch('degul');await say('데굴이',r==='win'?'졌다! 근데 안 분해! 왜냐면 또 할 거니까!':'이겼다! 이겼다! 한 판 더? 한 판 더?');}}

// ───── 4. 고드름 동굴 ─────
const mems=()=>['sk4d','sk4l','sk4h'].filter(k=>G.S.flags[k]).length;
MAPS.icecave=()=>{const m=snowy(newMap(38,28),1),F=G.S.flags;m.name='고드름 동굴';m.bgm='icecave';m.dark=true;m.mul='#a8c4ec';m.tint='rgba(14,26,84,.26)';
 const rs=[[18,0,2,28],[5,13,28,2],[5,8,2,6],[31,8,2,6]],cl=[[14,2,10,4],[13,16,12,8],[12,8,14,9],[3,5,8,10],[27,5,8,10],[4,17,8,6],[26,17,8,6],[8,14,4,6],[26,14,4,6]];rs.forEach(q=>paint(m,'path',...q));
 put(m,'saveStatue',21,21);for(const[x,y]of[[14,17],[23,18],[4,12],[33,12]])put(m,x%2?'cryB':'cryP',x,y);put(m,'ore',5,19);put(m,'ore',31,20);put(m,'bear',13,8);put(m,'bear',23,8);
 wild(m,419,rs,cl,['iRock','sRock','iRock'],['sStone','cubeB','cryB'],['sTuft2','sBall']);if(mems()<3)shut(m,11,6,16,1);
 m.foes=[[['icebug'],15,13],[['mole'],24,14],[['icebug','mole'],8,17],[['mole','mole'],29,17],[['icebug','icebug'],9,8],[['icebug','mole'],28,9]];
 m.chests=[{id:'i1',x:6,y:22,item:'cocoa',n:3},{id:'i2',x:32,y:22,gold:700},{id:'i3',x:14,y:22,item:'potato',n:3},{id:'i4',x:34,y:7,item:'ward',n:4}];
 m.spots=[{x:21,y:22,w:2,h:1,run:saveTalk},{x:5,y:5,w:2,h:2,run:()=>memSpot('d')},{x:31,y:5,w:2,h:2,run:()=>memSpot('l')},{x:17,y:10,w:1,h:1,run:()=>memSpot('h')}];paint(m,'block',5,5,2,2);paint(m,'block',31,5,2,2);paint(m,'block',17,10,1,1);
 secret4(m,'crown4',12,23,'얼음 속에 반짝이는 것이 박혀 있다.\n...부러진 왕관 조각이다. 엄청 비싸 보인다.');
 m.ground=(cx,cy)=>{for(const[x,y,k,c]of[[5,5,'sk4d','255,150,110'],[31,5,'sk4l','255,226,120'],[16.5,9.3,'sk4h','140,190,255']]){const X=x*TS-cx,Y=y*TS-cy,on=F[k];if(k==='sk4h'&&mems()<2&&!on)continue;glow(X+48,Y+50,on?60:86+Math.sin(G.t/18+x)*8,c,on?.25:.55);g.fillStyle='#4a86c0';g.beginPath();g.moveTo(X+6,Y+96);g.lineTo(X+14,Y+22);g.lineTo(X+46,Y-14);g.lineTo(X+80,Y+18);g.lineTo(X+92,Y+96);g.fill();g.fillStyle=on?'#cfe6f8':'#a4d4f4';g.beginPath();g.moveTo(X+12,Y+92);g.lineTo(X+20,Y+26);g.lineTo(X+46,Y-4);g.lineTo(X+74,Y+22);g.lineTo(X+84,Y+92);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(X+26,Y+80);g.lineTo(X+30,Y+30);g.lineTo(X+42,Y+14);g.lineTo(X+38,Y+80);g.fill();if(!on)star(X+50,Y+52,10+Math.sin(G.t/14)*2,`rgb(${c})`);}};
 m.sky=(x,y)=>skySnow(x,y,20,.5,.1);
 if(!F.cave4)m.boss={id:'lumi',x:1,y:1,hide:1,zone:[18,19,2,2],run:caveScene};else if(!F.seori&&mems()>=3)m.boss={id:'seori',x:19,y:3,zone:[14,4,10,2],run:seoriScene};
 if(F.seori==='friend')m.npcs=[{sheet:'seori',x:22,y:4,big:true,run:seoriChat}];if(!F.seori&&mems()<3)m.door={x:18,y:6,w:2,h:1,hide:1,run:()=>say('',`얼음벽이 길을 막고 있다. 벽 속에서 빛 세 개가 깜빡인다. (${mems()}/3)\n"기억이 녹아야, 길도 녹는다."`)};
 m.exits=[{x:18,y:27,w:2,h:1,to:'snowtown',tx:20,ty:7,dir:0,half:1},{x:18,y:0,w:2,h:3,to:'palace',tx:17,ty:25,dir:1,half:1}];return m;};
// 여왕전에 필요한 숨은 물건 (queen.js)
const SEC4={crown4:'부러진 왕관 조각',diary4:'여왕의 일기',awl4:'얼음 송곳'};
function secret4(m,k,x,y,txt){m.spots.push({x,y,w:1,h:1,run:async()=>{const F=G.S.flags;if(F[k])return say('','이제 아무것도 없다.');await say('',txt);F[k]=1;sfx('secret');await say('',`"${SEC4[k]}"을(를) 챙겼다.`.replace('을(를)',jong(SEC4[k])?'을':'를'));if(k==='crown4')await say('도리','...주인 찾아 줘야겠지? 그치? 응?');save();}});(m.glints=m.glints||[]).push([x,y,k]);paint(m,'block',x,y,1,1);const s0=m.objs.length;put(m,'cubeB',x,y);m.objs[s0].gl=k;}
async function caveScene(){const F=G.S.flags;F.cave4=1;delete M.boss;await say('도리','춥다... 그리고 조용하다.');await say('','얼음 속에서 희미하게, 사람 목소리가 들린다.');await say('루미','방금 들었어? 누가... 숫자를 세고 있어.');await wait(20);await say('도리','......이 목소리.');await say('루미','도리? 얼굴이 하얘.');await say('도리','추워서 그래. 가자. 서쪽이야, 소리 나는 데.');save();}
const MEMK={d:'sk4d',l:'sk4l',h:'sk4h'};
async function memSpot(k){const F=G.S.flags;if(F[MEMK[k]])return say('',{d:'얼음이 녹아 물이 되었다. 물이 아직 따뜻하다.',l:'얼음이 녹은 자리에 작은 불빛이 남아 있다.',h:'얼음이 깨졌다. 종이 부스러기가 몇 개 떨어져 있다.'}[k]);
 if(k==='h'&&mems()<2)return say('','얼음 속이 뿌옇다. 아직 아무것도 안 보인다.\n(동굴 양쪽 끝의 빛을 먼저 살펴보자.)');
 await say('',{d:'커다란 얼음 속에서 누군가 숫자를 세고 있다.\n미끄러운 얼음 바닥이 앞을 막고 있다.',l:'얼음 속에 작은 등불이 갇혀 있다.\n빛을 보내면 녹을 것 같다.',h:'이제 보인다. 얼음 속에... 하루가 앉아 있다.\n아니. 하루가 아니다.'}[k]);
 for(const f of{d:[()=>icePuzzle(0),()=>icePuzzle(1)],l:[()=>beamPuzzle(0),()=>beamPuzzle(1)],h:[()=>icePuzzle(2),()=>beamPuzzle(2)]}[k])if(!await f())return;
 await({d:memDori,l:memLumi,h:memHaru}[k])();F[MEMK[k]]=1;await learn4({d:'hide',l:'doze',h:'paperstar'}[k]);if(k!=='h')await learn4(k==='d'?'potfall':'whale');bgm(M.bgm);
 if(mems()===2)await say('','동굴 가운데에서, 얼음이 울리는 소리가 났다.\n북쪽 벽 앞의 얼음 속이 맑아졌다.');if(mems()===3){sfx('impact',.6);G.shake=14;if(M.door)openDoor();M.boss={id:'seori',x:19,y:3,zone:[14,4,10,2],run:seoriScene};await say('','쿠구궁. 북쪽 얼음벽이 녹아내렸다.\n그 너머에 누가 서 있다.');}save();}
async function learn4(k){const s=SKILLS[k];sfx('level');G.flash=1;await say('',`${{star4:'하루',lumi:'루미',dori:'도리'}[s.job]}가 새 스킬을 익혔다!\n"${s.name}"`);await say('',{paperstar:'턴마다 종이별이 2개씩 모이고, 탄을 아슬아슬하게 스치면\n1개씩 더 모인다. 최대 12개! 스킬로 한꺼번에 던진다.',doze:'적을 재워서 탄막이 느려지고, 공격이 약해진다.\n모두의 체력도 조금 찬다. 잡몹은 한 턴 푹 잔다!',hide:'이번 턴 모두가 받는 피해가 70% 줄고,\n막은 만큼 크게 돌려준다. 큰 공격이 올 때 쓰자!',whale:'별자리 고래를 깨워 적 하나에게 크게 부딪친다.\n루미의 마법 중에 가장 세다!',potfall:'솥을 던져 적 모두에게 떨어뜨린다.\n도리도 이제 세게 때릴 수 있다!'}[k]);}
// 얼음 속 기억: 푸르스름한 화면
const iceBack=draw=>back(()=>{const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#16305c');q.addColorStop(1,'#4a86b8');g.fillStyle=q;g.fillRect(0,0,640,480);draw();g.fillStyle='rgba(180,220,255,.12)';for(let i=0;i<7;i++){g.beginPath();g.moveTo(i*110-60,0);g.lineTo(i*110,0);g.lineTo(i*110-130,480);g.lineTo(i*110-210,480);g.fill();}});
async function memDori(){await fadeTo(1,24);bgm('sad');let day=0;const l=iceBack(()=>{glow(320,190,150,'255,170,110',.35);const X=320,Y=230;g.fillStyle='#20202c';g.beginPath();g.ellipse(X,Y+10,64,44,0,0,7);g.fill();g.fillStyle='#4a4454';g.beginPath();g.ellipse(X,Y,64,42,0,0,7);g.fill();g.drawImage(IMG.lid,X-66,Y-66+(day<1?Math.sin(G.t/7)*3:0),132,80);if(day<3)actor('mom',[2,3,2][day],(G.t/12|0)%4,120+((G.t*1.1)%400),260,4,{filter:'brightness(0) opacity(.5)'});});await fadeTo(0,30);
 await say('목소리','하나, 둘, 셋... 열! 도리야, 어디 숨었니?');await say('','솥뚜껑이 달그락거린다. 안에서 누가 웃음을 참고 있다.');await say('도리 엄마','어디 있을까? 장독대에도 없고, 이불 속에도 없네!');await wait(30);await say('도리 엄마','도리야. 이제 나와야지. 다들 짐을 다 쌌어.\n오늘 떠나야 해.');await say('','솥뚜껑은 조용하다.\n이기고 싶어서, 숨을 꾹 참고 있다.');day=1;await say('','하루가 지났다.');await say('도리 엄마','도리야아. 도리야!');day=2;await say('','이틀이 지났다. 목소리가 쉬었다.');day=3;await say('','사흘째.');await wait(60);await say('도리 엄마','도리야. 이제 나와.');await wait(50);await say('도리 엄마','...엄마가 졌어.');await wait(80);await fadeTo(1,40);l.close();await fadeTo(0,40);
 await say('도리','......');await say('도리','나, 이겼네.');await wait(40);await say('도리','나 진짜 잘 숨거든. 솥 안이 따뜻해서 잠들었어.\n일어나니까... 아무도 없더라.');await say('도리','버리고 간 줄 알았어. 그래서 까먹기로 했는데.\n사흘이나, 찾았네.');await say('도리','이겼는데. 왜 이렇게...');await wait(50);await say('하루','찾았다.');await say('도리','...뭐?');await say('하루','도리, 찾았다. 술래가 좀 늦었어.');await wait(70);await say('도리','......');await say('도리','천 년이나 걸리냐, 바보야.');await say('','도리가 웃으면서 울었다. 둘 다 진짜였다.');await say('도리','다음에 숨을 땐, 너희도 같이 숨어. 솥 큰 걸로 할게.');}
async function memLumi(){await fadeTo(1,24);bgm('ending');const l=iceBack(()=>{glow(320,170,170+Math.sin(G.t/18)*8,'255,226,120',.6);star(320,150,20,'#ffe27a');actor('dad',2,0,360,230,5);actor('lumi',3,0,226,254,3.6);});await fadeTo(0,30);
 await say('루미 아빠','루미야. 아직 안 자니?');await say('꼬마 루미','등 볼 거야! 아빠 올 때까지 안 잘 거야!');await say('루미 아빠','아빠 여기 왔는데.');await say('꼬마 루미','...그럼 내일 올 때까지!');await say('루미 아빠','졸리면 자도 돼. 그동안은 아빠가 보고 있을게.');await say('꼬마 루미','아빠는 언제 자?');await say('루미 아빠','음. 루미가 봐 주는 동안?');await say('꼬마 루미','그럼 내일은 내가 볼게! 모레는 아빠!\n그 다음은... 하암... 엄마...');await say('루미 아빠','그래. 돌아가면서.\n그러면 등은 안 꺼지고, 다들 잘 수 있지.');await wait(60);await fadeTo(1,40);l.close();await fadeTo(0,40);
 await say('루미','......');await say('루미','나, 잠들면 안 되는 줄 알았어. 내가 자면 등이 꺼지니까.\n그래서 별들한테도 계속... 힘내라고 했어.');await wait(40);await say('루미','아빠는 돌아가면서 하자고 했는데.');await say('도리','오. 그럼 별도 돌아가면서 자면 되는 거 아냐?');await wait(50);await say('루미','...도리야. 너 방금 엄청난 말 했어.');await say('도리','진짜? 뭔데? 나 뭐라고 했어?');}
async function memHaru(){await fadeTo(1,24);bgm('school');let look=0,sm=0;const l=back(()=>{drawSchool(120,130,1);g.fillStyle='rgba(20,50,110,.42)';g.fillRect(0,0,640,480);const x=8*TS-120,y=5.8*TS-130;glow(x+24,y,90,'150,200,255',.5);actor(look?'itl':'itl',look?0:1,0,x-12,y-20,4.5);for(let i=0;i<6;i++)paperStar(x-60+i*30,y+90+i%2*12,8,PAPERC[i%5],i);if(sm){g.fillStyle=`rgba(200,230,255,${.25+.15*Math.sin(G.t/6)})`;g.fillRect(0,0,640,480);}});await fadeTo(0,30);
 await say('','비 오는 교실. 아이가 혼자 종이별을 접고 있다.');await say('아이','구백구십칠.');await say('아이','구백구십팔.');await say('','하루와 똑같은 얼굴이다. 웃지 않는다.');await say('도리','...저게 이틀이구나.');await say('하루','저 교실, 알아. 비 냄새.\n저 책상 뒤에 낙서도 있어. "아님"이라고.');await say('루미','하루... 기억이 난 거야?');await say('하루','아니. 본 적은 있는데... 저 안에서 본 게 아니야.');await wait(40);await say('하루','저쪽에서. 거울 쪽에서 봤어.');await wait(60);look=1;sfx('spirit',.5);await say('','얼음 속의 아이가, 고개를 들었다.');await say('이틀','......왜 따라와.');await say('이틀','별은 내가 재울 거야. 이번엔 아무도 못 깨우게.');await say('하루','별이 왜...');await say('이틀','너는 그냥 웃고 있어. 그러려고 나왔잖아.');sm=1;sfx('impact',.7);G.shake=16;G.flash=1.2;await wait(30);await fadeTo(1,20);l.close();await fadeTo(0,30);
 await say('','얼음이 산산이 부서졌다. 노란 종이 한 장이 팔랑, 떨어졌다.');await wait(30);await say('','하루의 손이 저절로 움직였다. 접고, 돌리고, 접고.');await say('루미','하루, 그거 언제 배웠어?');await say('하루','...안 배웠어. 손이 알아.');await say('','손바닥 위에 작은 종이별이 하나 놓였다.');}
async function seoriScene(){const F=G.S.flags;P.dir=1;if(!F.seoriSeen){F.seoriSeen=1;await say('서리','정지.');await say('서리','여기부터 여왕님의 궁전이다. 방문 목적.');await say('도리','길 가던 중인데요.');await say('서리','방문증.');await say('도리','없는데요.');await wait(20);await say('서리','......나도 본 적 없다. 천 년 동안 아무도 안 왔다.');await say('루미','혼자서 계속 여기 서 계신 거예요?');await say('서리','교대가 온다. 오 분 뒤에.');await say('하루','언제부터 오 분 뒤였어?');await wait(40);await say('서리','......');await say('서리','질문은 근무 방해다. 창을 들겠다.');}else await say('서리',pick(['정지. ...또 너희인가.','방문 목적. ...묻는 게 규칙이다.','다리는 괜찮다. 덤벼라.']));
 if(!await bossGo('seori'))return;bgm(M.bgm);if(F.seori==='friend'){M.npcs.push({sheet:'seori',x:22,y:4,big:true,run:seoriChat});paint(M,'block',21,4,2,1);await say('서리','......앉아도 되나.');await say('도리','앉아요, 앉아! 누가 뭐래요!');await say('','서리가 천천히 앉았다. 갑옷에서 천 년 치 눈이 쏟아졌다.');await say('서리','...바닥이, 이렇게 가까웠군.');await say('서리','통과해라. 그리고... 여왕님께 전해 다오.\n이상 없었다고. 하루도, 이상 없었다고.');}
 else{await say('','서리가 무릎을 꿇었다. 끝까지 창은 놓지 않았다.');await say('서리','교대가... 오면... 전해 다오.');await say('서리','자리를... 비워서... 미안하다고.');await wait(50);await say('','갑옷 안에는 아무것도 없었다. 눈만 조금 들어 있었다.');await say('루미','......오 분 뒤에 온다고 했는데.');}
 save();}
async function seoriChat(){await say('서리',G.S.flags.glove4?pick(['교대 병사의 편지, 읽었다. ...늦은 게 아니라, 못 온 거였군.','장갑 한 짝은 내가, 한 짝은 여왕님이 갖기로 했다.']):pick(['앉아서 지키는 중이다. 규칙을 바꿨다.','오 분 쉬었다. 내일도 오 분 쉴 예정이다.']));const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:'연습 시합. 져도 잃는 것이 없다.'}],{x:330,y:150,w:290});if(c===1){const r=await rematch('seori');await say('서리',r==='win'?'자세가 좋아졌군. 합격이다.':'허리를 펴라. 다시.');}}
Object.assign(REST,{
 oldroad:{need:F=>F.road4&&!F.itl,async run(){await say('도리','하루는 이틀 만나면 뭐라고 할 거야?');await say('하루','...모르겠어.');await say('루미','나는 물어보고 싶어. 왜 우는지.');await say('도리','나는 밥 먹었냐고 물어볼래.\n우는 애들은 거의 다 배고픈 거거든. 내가 그랬어.');}},
 snowtown:{need:F=>F.degul&&!F.itl,async run(){await say('루미','나 전에는, 오늘이 안 끝났으면 좋겠다고 생각한 적 많아.');await say('도리','나도. 국밥 세 그릇 먹은 날.');await say('루미','근데 진짜로 안 끝나니까... 무섭다.\n좋은 날도, 끝나야 좋은 날이 되나 봐.');await say('하루','......');await say('도리','하루, 방금 이틀이랑 똑같은 얼굴 했어.');}},
 icecave:{need:F=>F.sk4d&&F.sk4l&&!F.itl,async run(){await say('루미','우리 다 옛날에 누굴 기다렸네.');await say('도리','나는 기다린 게 아니라 숨어 있었는데.');await say('루미','찾아 주길 기다린 거잖아.');await wait(30);await say('도리','......와. 루미 요즘 똑똑해.');await say('하루','나는, 누굴 기다렸을까.');}},
});
