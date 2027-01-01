'use strict';
// ───── 3장: 루미 혼자 (60~90%) ───── 물 아래 달무리 마을, 등대 가는 길, 등대 꼭대기
// 앞부분(0~60%)과 장마(90~100%)는 ch3b.js, 숨은 보스 미루는 miru.js
Object.assign(OBJ,{lighthouse:['lighthouse',0,0,3,7,[0,5,3,2]],boat:['boat',0,0,2,1,[0,0,2,1]]});
Object.assign(WARPS,{under:['물 아래 마을',12,14,1],coast:['등대 가는 길',5,14,1],tower:['등대 꼭대기',12,11,1]}); // 넷째 값 1 = 루미 혼자일 때만
Object.assign(MAPS,{
 // 달무리 마을을 좌우로 뒤집은 모습
 under(){const m=newMap(46,26),F=G.S.flags;m.name='물 아래 달무리 마을';m.bgm='under';m.floor=[11,5];m.pathShift=11;m.pathShiftY=-7;m.dark=true;m.mul=F.starlit?'#6f9fe6':'#4a6fb8';m.tint=F.starlit?'rgba(16,40,112,.1)':'rgba(8,16,60,.34)';m.rain=1;
  const rs=[[0,12,46,2],[15,8,3,14]],cl=[[3,6,26,14],[9,18,15,6],[31,6,11,13]];rs.forEach(q=>paint(m,'path',...q));
  put(m,'innHouse',4,7);put(m,'bakery',10,7);put(m,'glassHouse',19,7);put(m,'home',24,7);put(m,'pillar',16,7);put(m,'saveStatue',12,12);put(m,'well',19,16);put(m,'crateB',13,9);put(m,'berryTub',9,9);
  paint(m,'water',9,21,5,3);put(m,'boat',18,21);put(m,'board',14,19);
  wild(m,131,rs,cl,['pinkRound','round','rock'],['bush','fern'],['flower3','pebbleD','grass']);
  m.foes=[[['drop'],8,14],[['drop'],22,14],[['drop','drop'],27,12]];
  if(F.starlit)m.foes.push([['minnow'],33,9],[['axo'],35,16],[['minnow','axo'],38,8]);
  m.chests=[{id:'u1',x:5,y:16,item:'skewer',n:3},{id:'u2',x:27,y:17,item:'tonic',n:3},{id:'u3',x:32,y:17,item:'skewer',n:4},{id:'u4',x:40,y:7,gold:300}];
  m.spots=[{x:12,y:13,w:2,h:1,run:saveTalk},{x:16,y:9,w:1,h:1,run:wetLamp},{x:14,y:19,w:1,h:1,run:()=>say('','글씨가 거꾸로 적혀 있다.\n".을마 리무달" ...물에 비친 간판이다.')},{x:19,y:16,w:1,h:1,run:()=>say('루미','우물 속에... 하늘이 있어. 저 위가 진짜 우리 마을이구나.')},
   {x:4,y:9,w:4,h:1,run:()=>say('','문이 물처럼 일렁인다. 손이 그냥 통과한다.\n안에는 아무것도 비쳐 있지 않다.')}];
  ember(m,'e1',25,10);ember(m,'e2',11,10);ember(m,'e3',18,22);m.spots.push({x:18,y:21,w:2,h:1,run:()=>emberTalk('e3')});
  if(!F.starlit)m.door={x:31,y:12,w:1,h:2,wet:1,run:()=>say('','물이 거울처럼 굳어서 길을 막고 있다.\n'+(F.lampSeen?'별등이 켜지면 녹을지도 모른다.':'너무 어두워서 비친 얼굴도 안 보인다.'))};
  else if(!F.duo){m.boss={id:'mharu',x:42,y:12,dir:2,zone:[39,11,2,4],run:duoScene};m.npcs.push({img:'mdori',x:42,y:13,dir:2,run:duoScene});}
  m.exits=[{x:45,y:12,w:1,h:2,to:'coast',tx:2,ty:12,dir:3}];return m;},
 coast(){const m=newMap(46,24),F=G.S.flags;m.name='등대 가는 길';m.bgm='coast';m.floor=[11,5];m.pathShift=11;m.pathShiftY=-7;m.dark=true;m.mul='#6590d8';m.tint='rgba(14,30,92,.16)';m.rain=1;
  const rs=[[0,12,18,2],[34,12,9,2]],cl=[[2,8,14,10],[17,3,17,16],[34,8,10,9]];rs.forEach(q=>paint(m,'path',...q));
  paint(m,'water',3,19,40,4);put(m,'saveStatue',5,12);put(m,'lighthouse',39,3);put(m,'rock',8,8);put(m,'stump',12,16);put(m,'board',16,15);
  wild(m,149,rs,cl,['rock','crag','round'],['bush','fern'],['pebbleD','grass','pebbleD']);
  m.foes=[[['wetlamp'],10,10],[['shellin'],13,14],[['wetlamp','minnow'],21,16],[['shellin','axo'],28,5],[['wetlamp','shellin'],36,14]];
  m.chests=[{id:'s1',x:3,y:16,item:'skewer',n:3},{id:'s2',x:27,y:17,item:'tonic',n:3},{id:'s3',x:33,y:4,item:'dango',n:3},{id:'s4',x:42,y:15,gold:400}];
  m.spots=[{x:5,y:13,w:2,h:1,run:saveTalk},{x:16,y:15,w:1,h:1,run:()=>say('','아빠의 글씨다. "등대 문은 빛으로 연다.\n거울을 하나 돌리면 옆 거울도 따라 돈다. 루미는 금방 풀겠지."')}];
  for(let i=0;i<4;i++){const[x,y]=MIRRORS[i];paint(m,'block',x,y,1,1);m.spots.push({x,y,w:1,h:1,run:()=>turnMirror(i)});}paint(m,'block',LAMP0[0],LAMP0[1],1,1);m.spots.push({x:LAMP0[0],y:LAMP0[1],w:1,h:1,run:()=>say('','꺼지지 않은 작은 등이다. 위로 가느다란 빛이 나온다.\n거울에 비춰서 등대까지 보내면 될 것 같다.')});
  m.beam=1;if(!F.beam)m.door={x:40,y:10,w:1,h:1,hide:1,run:()=>say('','등대 문이 굳게 닫혀 있다.\n문 위의 유리알이 빛을 기다리는 것 같다.')};
  m.exits=[{x:0,y:12,w:1,h:2,to:'under',tx:44,ty:12,dir:2},{x:40,y:F.beam?10:99,w:1,h:1,to:'tower',tx:8,ty:12,dir:1,half:1}];return m;},
 tower(){const m=newMap(18,15),F=G.S.flags;m.name='아빠의 등대';m.bgm=F.jjaeng?'coast':'tower';m.floor=[11,19];m.pathShift=11;m.pathShiftY=7;m.dark=true;m.mul='#8fa4dc';m.tint='rgba(20,24,70,.14)';
  paint(m,'path',8,9,2,6);paint(m,'path',4,3,10,8);[['shelfA',4,2],['shelfB',12,2],['potA',4,9],['sack',13,8],['crateA',4,6]].forEach(q=>put(m,...q));put(m,'saveStatue',11,9);put(m,'crateC',6,5);
  decorate(m,163,(x,y)=>(x>3&&x<14&&y>1&&y<12)||((x===8||x===9)&&y>=9)||((x===7||x===10)&&y>=9&&y<14),['crag','crag2'],['potA','crateB'],['pebbleD']);
  m.spots=[{x:11,y:10,w:2,h:1,run:saveTalk},{x:6,y:5,w:1,h:1,run:()=>G.S.flags.diary?say('','아빠의 항해 일지다.\n마지막 줄. "이불은 덮었으려나."'):diaryScene()},{x:8,y:2,w:2,h:2,run:bigLamp}];paint(m,'block',8,2,2,2);m.biglamp=1;m.rain=.4;
  if(F.jjaeng)m.npcs=[{sheet:'jjaeng',x:12,y:6,big:true,run:jjaengChat}];else if(F.diary)m.boss={id:'jjaeng',x:9,y:5,zone:[4,7,10,2],run:jjaengScene};
  m.exits=[{x:8,y:14,w:2,h:1,to:'coast',tx:40,ty:11,dir:0}];return m;},
});
// ── 기억의 불씨 세 개 ──
function ember(m,k,x,y){(m.parts=m.parts||[]).push({k,x,y});m.spots.push({x,y,w:1,h:1,run:()=>emberTalk(k)});}
const EMBER={e1:['이불 속의 불씨',[['','문틈으로 작은 불빛이 샌다. 손을 대자, 목소리가 들린다.'],['???','아빠, 오늘도 가? 밖에 안개 엄청 많아!'],['루미 아빠','그러니까 가야지. 안개 속에 사람들이 있거든.\n루미가 등 켜 주면, 아빠는 하나도 안 무서워.']]],e2:['빵 냄새 나는 불씨',[['','식은 화덕 안에 불씨 하나가 살아 있다.'],['루미 엄마','루미야, 졸리면 들어와서 자. 엄마가 대신 볼게.'],['???','안 돼! 이건 내가 하는 거야! 하나도 안 졸... 하암.'],['루미','......이거, 나잖아. 여섯 살 때.']]],e3:['젖은 배의 불씨',[['','부서진 배에 묶인 등에서, 불씨 하나가 떨고 있다.'],['루미 아빠','다녀올게, 등지기 대장님.'],['???','응! 내가 꼭, 꼭 켜 놓고 있을게!'],['루미','왜 이걸... 잊고 있었지?\n아빠는 멀리 배 타러 간 거잖아. 다들 그렇게...'],['루미','...아니야. 내가. 내가 그렇게 말하고 다녔어.']]]};
// 남은 불씨가 있는 곳: [할 일에 적는 말, 루미가 하는 말]
const EMBERAT={e1:['오른쪽 위 우리 집 문 앞','우리 집 문 앞이야. 마을 오른쪽 위!'],e2:['왼쪽 위 빵집 문 앞','빵집 문 앞이야. 마을 왼쪽 위!'],e3:['맨 아래 부서진 배','배가 있는 데야. 우물에서 아래로 쭉 내려가면 돼!']},emberLeft=()=>['e1','e2','e3'].filter(k=>!G.S.flags['p_'+k]);
const embers=()=>['e1','e2','e3'].filter(k=>G.S.flags['p_'+k]).length;
async function emberTalk(k){const F=G.S.flags;if(F['p_'+k])return k==='e3'?say('','아빠의 배다. 바닥에 구멍이 나 있다.'):say('','불씨가 있던 자리가 아직 따뜻하다.');sfx('spirit',1.2);bgm('sad');await fadeTo(.7);for(const[w,t]of EMBER[k][1])await say(w,t);await fadeTo(0);F['p_'+k]=1;sfx('secret');bgm(M.bgm);await say('',`"${EMBER[k][0]}"를 손에 담았다. (${embers()}/3)`);await say('루미',embers()===3?'세 개 다 모였어. 별등으로 가자.':'또 따뜻한 게 느껴져... '+EMBERAT[emberLeft()[0]][1]);save();}
// ── 60%: 별등지기 각성 ──
async function wetLamp(){const F=G.S.flags;if(F.starlit)return say('','물속에서도 별등이 따뜻하게 타고 있다.\n받침돌의 글씨가 거꾸로 비친다. "루미가 제일 먼저 켜는 등."');
 if(embers()<3){F.lampSeen=1;await say('','물에 잠긴 별등이다. 심지까지 흠뻑 젖어 있다.');return say('루미',embers()?`불씨가 아직 모자라. (${embers()}/3)\n${EMBERAT[emberLeft()[0]][1]}`:'불을 붙이려면 불씨가 있어야 하는데...\n마을 어딘가에 반짝이는 게 있었어.');}
 bgm(null);await say('','젖은 심지에 불씨를 하나씩 올린다.\n치익. 꺼진다. 치익. 또 꺼진다.');await say('루미','괜찮아. 다시.');await wait(30);await say('루미','...있잖아. 나 지금 하나도 안 괜찮아.\n무섭고, 춥고, 하루도 도리도 없어.');await say('루미','그래도 켤 거야. 무서워도 켜는 거야. 나는,');G.shake=10;await wait(20);await say('루미','등지기 대장이니까!');
 sfx('level');G.flash=2;G.shake=16;F.starlit=1;F.staff=1;bgm('under');await wait(60);await say('','별등이 활짝 타올랐다! 불빛이 루미의 손으로 모여든다.');healAll();await say('','루미가 "별등지기"로 각성했다!\n"별등 지팡이"를 얻었다. 마력이 크게 올랐다!');await say('','별빛 화살이 훨씬 세졌다.\n새 스킬: 유성우, 별등 켜기, 거울 빛, 은하수!');
 openDoor();await say('','동쪽 길을 막던 거울이 녹아내렸다.');const x=P.x,y=P.y;enterMap('under',Math.round(x/TS),Math.round(y/TS),P.dir);M.title=0;save();}
// ── 보스 3: 비친 하루와 비친 도리 ──
// 비친 하루는 지금 하루의 직업 옷을 입는다
function wetHaru(){for(const f of['','_face']){const i=IMG[heroImg()+f];if(!i)continue;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.imageSmoothingEnabled=false;x.filter='hue-rotate(195deg) saturate(.6) brightness(.85)';if(f){x.translate(i.width,0);x.scale(-1,1);}x.drawImage(i,0,0);IMG['mharu'+f]=c;}}
async function duoScene(){const F=G.S.flags;wetHaru();P.dir=3;if(!F.duoSeen){F.duoSeen=1;await say('루미','하루! 도리! 찾으러 와 줬구나!');await wait(30);await say('비친 하루','......');await say('루미','...하루? 왜 그림자가 거꾸로야?');await say('비친 도리','네가 또 잠들면 어떡해? 우리도 안 돌아오면?');await say('비친 하루','...혼자서는 아무것도 못 하잖아.');await wait(30);await say('루미','진짜 하루는 그런 말 안 해.');await say('루미','0.1초 만에 "갈래"라고 했단 말이야!');}
 healAll();sfx('heal');if(await startBattle(['mharu','mdori'])!=='win')return;F.duo=who();F.try_mharu=0;delete M.boss;M.npcs=M.npcs.filter(n=>n.img!=='mdori');paint0(42,13,1,1);bgm(M.bgm);
 if(F.duo==='friend'){await say('비친 도리','...하나 물어봐도 돼? 진짜 도리는, 웃을 때 어떤 얼굴이야?');await say('루미','코가 이렇게 찡그려져. 그리고 꼭 "하하!" 하고 소리 내.');await say('비친 도리','...하하. 이렇게?');await say('비친 하루','나는 네가 기억하는 하루야. 진짜 하루는\n여기 비친 적이 한 번도 없거든. ...이상하지?');await say('비친 하루','진짜가 데리러 올 거야. ...유리를 두드리느라 손이 빨개졌거든.');}
 else{await say('비친 하루','...이겼네. 혼자서.');await say('루미','혼자 아니야. 너희 생각하면서 싸웠어.\n그러니까 셋이 이긴 거야.');}
 await say('','둘의 모습이 물결처럼 흩어졌다.\n머리 위에서 쿵, 쿵, 하고 유리 두드리는 소리가 들린다.');sfx('impact',1.9);M.knock=1;await wait(26);sfx('impact',1.9);await wait(90);await say('루미','...들려. 나 여기 있어! 조금만 기다려!');save();}
// ── 등대 문: 거울로 빛 보내기 ── 거울을 하나 돌리면 옆 거울도 돈다
const LAMP0=[19,17],MIRRORS=[[19,6],[26,6],[26,11],[32,11]],LENS=[32,4]; // 거울 0: / , 1: \  (정답은 0,1,1,0)
const mirState=()=>G.S.flags.mir||(G.S.flags.mir=[1,1,0,1]);
// 빛이 지나가는 칸들. 유리알에 닿으면 ok
function beamPath(){const st=mirState(),pts=[[...LAMP0]];let[x,y]=LAMP0,dx=0,dy=-1,ok=false;for(let n=0;n<90;n++){x+=dx;y+=dy;if(x<17||y<3||x>33||y>18)break;if(x===LENS[0]&&y===LENS[1]){ok=true;break;}const i=MIRRORS.findIndex(q=>q[0]===x&&q[1]===y);if(i>=0){pts.push([x,y]);[dx,dy]=st[i]?[dy,dx]:[-dy,-dx];}}pts.push([x,y]);return{pts,ok};}
async function turnMirror(i){const F=G.S.flags;if(F.beam)return say('','거울이 빛을 곧게 보내고 있다.');const st=mirState().slice();for(const k of[i,i+1])if(k<4)st[k]^=1;F.mir=st;sfx('ok',.8);await wait(12);if(!beamPath().ok)return save();
 F.beam=1;sfx('secret');G.flash=1;await wait(40);openDoor();M.exits.find(e=>e.to==='tower').y=10;G.shake=8;await say('','빛이 유리알에 닿았다! 동쪽 등대의 문이 열렸다.');await say('루미','봤지, 아빠? 금방 풀었어.');save();}
// ── 75%: 항해 일지 ──
async function diaryScene(){const F=G.S.flags;await say('','나무 상자 위에 낡은 공책이 있다.\n"항해 일지. 나루지기 겸 등지기 대장의 아빠."');await say('루미','아빠 글씨야.');bgm('sad');await fadeTo(.8,30);
 await say('일지','안개가 짙다. 별등이 꺼졌다.');await wait(30);await say('루미','......');await say('일지','루미가 잘못한 게 아니다. 별이 지친 거다.\n여섯 살이 이 시간까지 깨어 있었으면, 그게 더 큰일이지.');await wait(40);await say('일지','안개 속에 배가 두 척 더 있다. 아이들 목소리가 난다.\n저 사람들을 먼저 데려다주고 가야겠다.');await say('일지','두 척 다 나루에 닿았다. 다행이다.\n이제 내 차례인데, 배에 물이 조금 샌다.');await say('일지','루미가 많이 기다리겠다. 자고 있으면 좋겠다.\n이불은 덮었으려나.');await wait(60);await fadeTo(0,40);
 await say('루미','......덮었어.');await wait(30);await say('루미','나, 이불 덮고 있었어, 아빠.');await wait(50);F.diary=1;save();G.shake=14;G.flash=1.5;sfx('impact',.6);bgm(null);await say('','"읽지 마아아아아!!!"\n커다란 해가 물을 가르며 내려온다!');M.boss={id:'jjaeng',x:9,y:5,zone:[4,7,10,2],run:jjaengScene};P.x=8.5*TS;P.y=8*TS;P.dir=1;P.trail=P.trail.map(()=>[P.x,P.y,1]);await jjaengScene();}
// ── 보스 4: 쨍쨍이 ──
async function jjaengScene(){const F=G.S.flags;P.dir=1;if(!F.sunSeen){F.sunSeen=1;await say('쨍쨍이','안녕! 난 늘맑음 마을 촌장 쨍쨍이! 우리 마을은 천 년째 맑음!');await say('쨍쨍이','그러니까 그 공책 이리 내! 그걸 읽으면 울잖아!\n울면 안 돼! 울면 비가 온단 말이야!');await say('루미','싫어. 이건 우리 아빠 거야.');await say('쨍쨍이','웃어! 아까처럼 웃어! 옛날에도 호수가 웃게 해 줬잖아!');await say('루미','...그게 너였구나. 내가 다 잊어버린 거.');await say('루미','고마웠어. 그때는 진짜로 힘들었거든.\n근데 이제 돌려줘. 내 거야. 슬픈 것도.');}
 healAll();sfx('heal');if(await startBattle(['jjaeng'])!=='win')return;const clean=G.lastHits===0;F.jjaeng=who();F.try_jjaeng=0;delete M.boss;bgm('sad');
 await say('쨍쨍이',F.jjaeng==='friend'?'...이상하다. 눈에서 물이 나와. 비 아니야. 비 아닌데.':'...졌다. 맑음이... 졌어...');await say('쨍쨍이','옛날에 큰비가 왔어. 다들 소중한 걸 잃어버렸어.\n아이들이 우는데, 나는 해라서 반짝이는 것밖에 못 했어.');await say('쨍쨍이','그래서 딱 하루만 웃게 해 주자고 했어. 딱 하루만.');await wait(30);await say('쨍쨍이','...근데 다음 날 다시 울까 봐, 하루만 더. 하루만 더.\n그러다 천 년이 됐어.');
 await say('루미','있잖아. 비 온 다음 날 해가 제일 예뻐.\n비가 안 오면, 그걸 못 봐.');await say('쨍쨍이',F.jjaeng==='friend'?'......나, 예뻐?':'...그런 말, 처음 들어.');M.npcs=[{sheet:'jjaeng',x:12,y:6,big:true,run:jjaengChat}];paint(M,'block',11,6,2,1);if(!freeAt(P.x,P.y)){P.x=8*TS;P.y=8*TS;}
 if(clean)await giveLantern();else await say('쨍쨍이','근데 너 아프겠다. 많이 맞았지. 미안.\n한 대도 안 맞는 애가 있으면 진짜 대단할 텐데!');
 await say('','등대의 큰 등이 꺼져 있다. 루미가 켤 수 있을 것 같다.\n(쨍쨍이에게 말을 걸면 다시 겨룰 수 있다.)');bgm(M.bgm);save();}
async function giveLantern(){if(G.S.gear.lantern)return say('쨍쨍이','또 한 대도 안 맞았어?! 너 진짜 대단하다!!');await say('쨍쨍이','한 대도 안 맞았어?! 너 대단하다!');await say('쨍쨍이','내가 특별히 너한테 이 반짝이는 등불을 줄게!\n옛날에 호수에서 주웠는데, 누구 건지는 몰라!');gain('lantern');sfx('secret');G.flash=1;await say('','"정체불명의 등불"을 얻었다!\n쓰러질 공격을 전투마다 3번, 체력 1로 버틴다.');if(!worn('lantern'))await say('','장신구 칸이 꽉 찼다. 메뉴의 "장신구"에서 바꿔 끼우자.');await say('루미','...이상하다. 왜 이렇게 따뜻하지?');}
async function jjaengChat(){await say('쨍쨍이',pick(['오늘은... 조금 흐림! 흐림도 해 보니까 괜찮다!','너희 아빠 배가 데려다준 아이들, 우리 마을에 살았어.\n그 애들 할머니가 됐을 때도 네 아빠 얘기를 했어.','웃는 얼굴 말고 다른 얼굴 연습 중이야. 이건 "음..." 하는 얼굴!']));const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:G.S.gear.lantern?'연습 시합. 져도 잃는 것이 없다.':'한 대도 안 맞고 이기면 좋은 일이 생길지도?'}],{x:330,y:150,w:290});if(c!==1)return;await say('쨍쨍이','좋아! 맑음, 간다아아!');const r=await rematch('jjaeng');if(r==='win'&&G.lastHits===0){await giveLantern();save();}else await say('쨍쨍이',r==='win'?`이겼네! ${G.lastHits}번 맞았어! 아깝다!`:'내가 너무 뜨거웠지? 물 마시고 다시 하자!');}
// ── 90%: 등대에 불을 켠다 ──
async function bigLamp(){const F=G.S.flags;if(!F.jjaeng)return say('','등대의 큰 등이다. 오래전에 꺼졌다.\n유리에 비친 루미가 이쪽을 보고 있다.');const c=await choose([{label:'아직'},{label:'등대에 불을 켠다',desc:'루미 혼자의 이야기가 끝난다.'}],{x:190,y:190,w:300});if(c!==1)return;
 bgm(null);await say('루미','아빠. 나 늦었지. 이제 켤게.');sfx('power');G.flash=1.5;M.lit=1;await wait(70);bgm('ending2');await say('','등대의 빛이 물 아래 마을을 천천히 쓸고 지나간다.\n빛이 닿은 곳마다, 거꾸로 내리던 비가 멈춘다.');await say('루미','......');await wait(40);await say('루미','보고 싶었어.');await wait(30);await say('루미','보고 싶었어, 아빠. 보고 싶었어...');await wait(50);await say('','루미가 울었다. 아주 오랫동안 못 울었던 만큼.');await say('','눈물이 떨어진 자리부터, 머리 위의 거울이 녹기 시작했다.');
 for(let i=0;i<3;i++){sfx('impact',1.7+i*.1);G.shake=5+i*4;await wait(26);}sfx('whoosh',.6);G.flash=2;M.npcs.push({img:heroImg(),x:7,y:7,dir:3,run:()=>{}},{img:'dori',x:10,y:7,dir:2,run:()=>{}});P.x=8.5*TS;P.y=7*TS;P.dir=0;P.trail=P.trail.map(()=>[P.x,P.y,0]);await wait(50);
 await say('도리','찾았다! 이번 술래는 우리야!');await say('하루','...늦어서 미안.');await wait(30);await say('루미','하루, 도리.');await say('루미','나, 안 괜찮아.');await wait(30);await say('하루','응. 같이 있을게.');await say('도리','나도 나도! 꼬치도 가져왔어! ...젖었지만!');await wait(30);await fadeTo(1,50);
 F.soloend=1;delete F.solo;healAll();await layer({t:0,update(){if(++this.t>90&&hit.ok)this.close();},draw(){g.fillStyle='#061024';g.fillRect(0,0,640,480);const a=Math.sin(G.t/70)*.5;g.save();g.translate(320,120);g.rotate(a);const q=g.createLinearGradient(0,0,420,0);q.addColorStop(0,'rgba(255,240,180,.4)');q.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=q;for(let i=0;i<2;i++){g.beginPath();g.moveTo(0,0);g.lineTo(420,-60);g.lineTo(420,60);g.fill();g.rotate(Math.PI);}g.restore();g.drawImage(IMG.lighthouse,284,96,72,168);text('루미 혼자의 이야기 끝',320,290,{align:'center',size:36,color:'#ffe9b0'});text('다시, 셋이서',320,344,{align:'center',small:1,color:'#a9c4ff'});if(this.t>90)text('확인',320,410,{align:'center',small:1,color:'#a9a6c4'});}});
 if(!F.rainy)return afterLamp();enterMap('moon',14,17,0);save();await fadeTo(0,30);await say('도리','달무리 마을 우물에서 물 아래로 다시 갈 수 있대. 루미 혼자만!');}
// ── 시작 ── 거울에 끌려 들어온 순간부터
const SOLO=['p_e1','p_e2','p_e3','lampSeen','starlit','staff','duo','duoSeen','mir','beam','diary','sunSeen','jjaeng','soloend','u1','u2','u3','u4','s1','s2','s3','s4','try_mharu','try_jjaeng'];
async function soloStart(){const F=G.S.flags;for(const k of SOLO)delete F[k];F.solo=1;F.lakeSeen=1;healAll();await fadeTo(1);bgm(null);sfx('whoosh',.5);await say('','비친 손이 루미를 끌어당겼다.\n하루와 도리의 손이 닿기 직전, 물이 거울처럼 딱딱하게 굳었다.');await say('','......');enterMap('under',16,20,0);await fadeTo(0,40);await say('루미','...으. 여기 어디야? 하루? 도리?');M.knock=1;sfx('impact',1.9);await wait(26);sfx('impact',1.9);await wait(100);await say('루미','저 위에...! 하루가 유리를 두드리고 있어. 소리가 안 들려.');await say('루미','달무리 마을이랑 똑같은데 전부 거꾸로야. 비도 위로 내려.');await say('루미','괜찮아. 나는 별등도 켜 봤고, 야시장도 가 봤고... 괜찮아. 하하.');await wait(30);await say('루미','......왜 안 괜찮지?');await say('','여기서부터 루미 혼자다. 체력이 늘고, 턴마다 TP가 조금씩 찬다.\n마을 가운데 별등을 조사해 보자.');save();}
function objective3(){const F=G.S.flags;if(F.jjaeng)return'등대 꼭대기에서 불 켜기';if(F.diary)return'쨍쨍이에게서 일지 지키기';if(F.beam)return'등대 꼭대기로 올라가기';if(F.duo)return'빛으로 등대 문 열기';if(F.starlit)return'동쪽 길로 가기';if(embers()===3)return'가운데 별등에 불 붙이기';if(F.lampSeen)return`불씨 찾기 (${embers()}/3): ${EMBERAT[emberLeft()[0]][0]}`;return'마을 가운데 별등 조사하기';}
// 3장 혼자 부분을 끝내면 우물에서 다시 내려갈 수 있다
{const old=wellTalk;wellTalk=async()=>{const F=G.S.flags;if(!F.soloend)return old();const c=await choose([{label:'그만두기'},{label:'야시장으로'},{label:'물 아래로 (루미 혼자)'}],{x:170,y:180,w:330});if(c===1)return old();if(c!==2)return;F.solo=1;healAll();sfx('whoosh',.7);await fadeTo(1);enterMap('under',16,19,0);await fadeTo(0);save();};}
// 물 아래에서 나가는 길: 혼자 이야기를 끝낸 뒤에는 마을 우물로 올라간다
async function soloLeave(){const c=await choose([{label:'그만두기'},{label:'물 위로 올라가기'}],{x:200,y:190,w:290});if(c!==1)return;delete G.S.flags.solo;healAll();sfx('whoosh');await fadeTo(1);enterMap('moon',14,16,0);await fadeTo(0);save();}
{const old=MAPS.under;MAPS.under=()=>{const m=old();if(G.S.flags.soloend)m.spots.unshift({x:19,y:16,w:1,h:1,run:soloLeave});return m;};}
// 거꾸로 내리는 비, 유리를 두드리는 하루와 도리, 빛줄기. worldDraw가 맨 위에 그린다
function drawUnder(cx,cy){if(M.beam)drawBeam(cx,cy);if(M.biglamp){const x=9*TS-cx,y=3*TS-cy,on=M.lit;if(on){const a=G.t/40;g.save();g.translate(x,y);for(let i=0;i<2;i++){g.rotate(a+i*Math.PI);g.fillStyle='rgba(255,240,170,.22)';g.beginPath();g.moveTo(0,0);g.lineTo(700,-110);g.lineTo(700,110);g.fill();g.rotate(-a-i*Math.PI);}g.restore();}glow(x,y,on?120:30,on?'255,240,170':'130,200,255',on?.8:.35);}
 if(M.rain&&!M.lit){g.fillStyle='rgba(170,215,255,.42)';const n=70*M.rain;for(let i=0;i<n;i++){const v=5+i%4,x=((i*97-cx*.9)%660+660)%660-10,y=490-((G.t*v+i*61+cy*.9)%510+510)%510;g.fillRect(x|0,y|0,2,9+i%3*4);}}
 if(M.id!=='tower'&&(M.knock||G.t%1700===0)){M.knock=(M.knock||1)+1;const t=M.knock,k=Math.sin(clamp(t/170,0,1)*Math.PI);if(t>170)M.knock=0;else{g.save();g.globalAlpha=k*.5;glow(320,40,230,'150,200,255',.6);const j=t%40<8?6:0;actor(heroImg(),0,j?1:0,238,-8+j,5,{alpha:k*.55,filter:'brightness(1.5) saturate(.5)'});actor('dori',0,j?0:1,330,-8+(6-j),5,{alpha:k*.55,filter:'brightness(1.5) saturate(.5)'});g.globalAlpha=k*.7;g.strokeStyle='#d8f0ff';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.ellipse(320,92,90+i*46+t%40*1.4,8+i*5,0,0,7);g.stroke();}g.restore();}}}
function drawBeam(cx,cy){const{pts,ok}=beamPath(),Q=([x,y])=>[x*TS+24-cx,y*TS+24-cy];g.save();g.lineCap='round';for(const[w,c]of[[14,'rgba(255,226,130,.2)'],[6,'rgba(255,236,160,.6)'],[2,'#fffbe0']]){g.lineWidth=w+Math.sin(G.t/9);g.strokeStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...Q(p)):g.moveTo(...Q(p)));if(ok){g.lineTo(...Q([40,4]));}g.stroke();}
 const[lx,ly]=Q(LAMP0);glow(lx,ly,44,'255,226,130',.6);g.fillStyle='#3b3550';g.fillRect(lx-10,ly-14,20,30);g.fillStyle='#ffe27a';g.fillRect(lx-7,ly-10,14,20);
 MIRRORS.forEach((p,i)=>{const[x,y]=Q(p),s=mirState()[i]?1:-1;g.fillStyle='#4b3a5c';g.fillRect(x-14,y+12,28,8);g.fillStyle='#6a5480';g.fillRect(x-4,y,8,14);g.lineWidth=11;g.strokeStyle='#5a4a6c';g.beginPath();g.moveTo(x-15*s,y-15);g.lineTo(x+15*s,y+15);g.stroke();g.lineWidth=6;g.strokeStyle='#d8f4ff';g.beginPath();g.moveTo(x-14*s,y-14);g.lineTo(x+14*s,y+14);g.stroke();});
 const[x,y]=Q(LENS);glow(x,y,ok?60:18,ok?'255,240,170':'150,200,255',.7);g.fillStyle='#4b3a5c';g.beginPath();g.arc(x,y,15,0,7);g.fill();g.fillStyle=ok?'#fff6c8':'#7fb8e8';g.beginPath();g.arc(x,y,10,0,7);g.fill();g.restore();}
