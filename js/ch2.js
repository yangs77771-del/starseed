'use strict';
// ───── 2장: 그믐 야시장 ───── 맵, 이야기, 놀거리, 히든 보스 꽝이
Object.assign(OBJ,{
 bakery:['TilesetHouse',23,0,3,3,[0,1,3,2]],glassHouse:['TilesetHouse',26,0,3,3,[0,1,3,2]],
 stallA:['TilesetHouse',16,16,3,2,[0,0,3,2]],stallB:['TilesetHouse',19,16,3,2,[0,0,3,2]],
 fishTub:['TilesetHouse',16,13,1,1,[0,0,1,1]],herbTub:['TilesetHouse',17,13,1,1,[0,0,1,1]],berryTub:['TilesetHouse',18,13,1,1,[0,0,1,1]],crateA:['TilesetHouse',19,14,1,1,[0,0,1,1]],crateB:['TilesetHouse',20,14,1,1,[0,0,1,1]],crateC:['TilesetHouse',20,15,1,1,[0,0,1,1]],sack:['TilesetHouse',21,13,1,1,[0,0,1,1]],
 flagR:['TilesetHouse',23,20,1,2,[0,1,1,1]],flagG:['TilesetHouse',25,20,1,2,[0,1,1,1]],flagP:['TilesetHouse',27,20,1,2,[0,1,1,1]],flagY:['TilesetHouse',28,20,1,2,[0,1,1,1]],
 bearStone:['TilesetHouse',1,19,2,3,[0,1,2,2]],signLong:['TilesetElement',11,1,3,1,[0,0,3,1]],
 shelfA:['TilesetElement',3,7,2,2,[0,0,2,2]],shelfB:['TilesetElement',8,7,2,2,[0,0,2,2]],shelfC:['TilesetElement',10,7,2,2,[0,0,2,2]],potA:['TilesetElement',0,10,1,1,[0,0,1,1]],chestA:['TilesetElement',1,9,1,1,[0,0,1,1]],
 lampR:['TilesetHouse',6,3,1,1,[0,0,1,1]],jar1:['jar',0,0,1,1,[0,0,1,1]],
});
const LAMPS={lampR:'255,120,70',jar1:'255,226,130',flagY:'255,210,110'}; // 은은하게 빛나는 물건
Object.assign(WARPS,{pass:['안개 고갯길',37,10],moon:['달무리 마을',12,14],market:['그믐 야시장',7,21],vault:['기억 창고',22,25],loft:['등불 마루',15,14]});
Object.assign(MAPS,{
 pass(){const m=newMap(44,24);m.name='안개 고갯길';m.bgm='pass';m.floor=[0,5];m.pathShiftY=-7;const F=G.S.flags;
  const rs=[[32,10,12,2],[32,4,2,8],[20,4,14,2],[20,4,2,14],[8,16,14,2],[8,8,2,10],[0,8,10,2]],cl=[[35,7,8,8],[24,2,8,8],[17,9,8,7],[11,13,9,8],[4,5,9,8]];
  rs.forEach(q=>paint(m,'path',...q));put(m,'saveStatue',37,8);put(m,'stump',26,7);put(m,'signLong',38,13);
  wild(m,61,rs,cl,['round','pine','rock'],['bush','fern'],['grass','flower2','grass']);
  m.foes=[[['kappa'],29,5],[['flutter'],26,3],[['kappa','flutter'],21,11],[['flutter','flutter'],14,16],[['kappa','kappa'],9,11]];
  m.chests=[{id:'pa1',x:25,y:9,item:'skewer',n:2},{id:'pa2',x:19,y:20,gold:240},{id:'pa3',x:5,y:12,item:'ward',n:2}];
  m.spots=[{x:37,y:9,w:2,h:1,run:saveTalk},{x:38,y:13,w:3,h:1,run:()=>say('','← 서쪽: 달무리 마을\n(별등이 아주 밝습니다. 찾기 쉬워요.)')}];
  if(F.frog==='friend')m.npcs.push({sheet:'frog',x:41,y:9,big:true,run:()=>say('꿀꺽이','개굴! 배웅 나왔다굴! 산 너머 노래도 배워 오라굴!')});
  m.exits=[{x:43,y:10,w:1,h:2,to:'village',tx:2,ty:11,dir:3},{x:0,y:8,w:1,h:2,to:'moon',tx:27,ty:10,dir:2}];return m;},
 moon(){const m=newMap(30,22);m.name='달무리 마을';const F=G.S.flags,night=F.momMet&&!F.ch2end;m.bgm=F.momMet&&!F.ch2end?'sad':'moon';m.floor=[11,5];m.pathShift=11;m.pathShiftY=-7;m.dark=!!night;m.tint='rgba(26,18,70,.46)';
  paint(m,'path',0,10,30,2);paint(m,'path',13,3,3,15);paint(m,'path',10,13,9,5);
  put(m,'home',4,7);put(m,'glassHouse',9,7);put(m,'bakery',18,7);put(m,'innHouse',23,7);put(m,'pillar',14,5);put(m,'saveStatue',11,12);put(m,'well',14,15);put(m,'berryTub',21,9);put(m,'crateB',17,9);
  paint(m,'water',21,14,6,5);put(m,'pinkTree',3,13);put(m,'pinkTree',6,16);put(m,'pinkTree',24,3);put(m,'pinkTree',7,2);
  decorate(m,71,(x,y)=>(x>1&&y>1&&x<28&&y<20)||((x>=28||x<2)&&(y===10||y===11)),['pinkRound','round'],['bush','fern'],['flower','flower2','flower3','flower3']);
  m.npcs=[{img:'mom',x:19,y:10,run:momTalk},{img:'gran',x:8,y:12,run:granTalk},{img:'fisher',x:20,y:16,run:fisherTalk},{img:'bard',x:16,y:17,run:bardTalk}];
  m.spots=[{x:11,y:13,w:2,h:1,run:saveTalk},{x:14,y:15,w:1,h:1,run:wellTalk},{x:14,y:7,w:1,h:1,run:()=>say('','별등이 환하게 빛나고 있다.\n받침돌에 작은 글씨. "루미가 제일 먼저 켜는 등."'+(F.ch3end?'\n그 밑에 새 글씨. "졸리면 자도 됨."':''))},{x:5,y:9,w:1,h:1,run:()=>say('루미',F.ch2end?'내 방이야! ...엄마가 매일 청소했대. 누구 방인지도 모르면서.':'여기 우리 집인데... 문패에서 내 이름만 지워져 있어.')}];
  m.exits=[{x:29,y:10,w:1,h:2,to:'pass',tx:2,ty:8,dir:3},...(F.ch2end?[{x:0,y:10,w:1,h:2,to:'ferry',tx:33,ty:9,dir:2}]:[])];if(!F.ch2end)m.door={x:0,y:10,w:1,h:2,hide:1,run:()=>say('','서쪽은 안개 나루. 안개가 너무 짙어서 아직은 갈 수 없다.')};
  if(!F.momMet)m.boss={id:'mung',x:19,y:9,hide:1,zone:[20,8,2,5],run:momScene};return m;},
 market(){const m=newMap(42,27);m.name='그믐 야시장';const F=G.S.flags;m.bgm=F.stolen?'lumi':'market';m.floor=[11,19];m.pathShift=11;m.pathShiftY=7;m.dark=true;m.tint=F.ch2end?'rgba(12,8,40,.6)':'rgba(44,14,74,.36)';
  const rs=[[3,12,37,3],[4,12,3,11],[18,0,3,24],[34,12,3,10]],cl=[[2,18,8,7],[12,3,15,7],[12,17,15,7],[29,17,11,8]];
  rs.forEach(q=>paint(m,'path',...q));
  put(m,'saveStatue',7,19);put(m,'well',3,20);
  put(m,'stallA',10,9);put(m,'stallB',14,9);put(m,'stallA',22,9);put(m,'stallB',26,9);put(m,'stallB',10,16);put(m,'stallA',24,16);put(m,'stallA',29,9);
  [['lampR',9,10],['lampR',13,10],['lampR',17,10],['lampR',21,10],['lampR',25,10],['lampR',32,10],['lampR',33,16],['lampR',37,16],['lampR',17,3],['lampR',21,3],['fishTub',13,16],['herbTub',9,16],['crateA',27,16],['crateC',31,22],['sack',38,22],['crateB',30,18],['flagR',17,15],['flagP',21,15],['flagY',16,1],['flagG',22,1]].forEach(q=>put(m,...q));
  wild(m,83,rs,cl,['crag','crag2','rock'],['crateB','sack','potA'],['pebbleD']);
  m.npcs=[];const N=(img,x,y,run)=>m.npcs.push({img,x,y,run});
  if(F.scale){N('shop',11,11,()=>shopTalk(2));N('smith',15,11,()=>smithTalk(2));N('guest',23,11,gachaTalk);N('kid',27,11,fishTalk);N('tea',30,11,teaTalk);N('mouse',11,18,()=>say('손님',pick(['여기서는 다들 뭘 맡겼는지 몰라. 그게 규칙이거든.','뒷골목에 고장 난 뽑기 기계가 있대. 동전 말고 "표"를 넣어야 한대.','찢어진 표는 세 조각이래. 뽑기, 우물 밑바닥, 그리고 창고의 빈 선반.','무기 두 개를 합칠 수 있다는 소문 들었어? 여기 대장장이만 할 줄 안대.'])));
   if(F.scale==='friend')m.npcs.push({sheet:'scale',x:6,y:11,big:true,run:()=>say('저울이',pick(['두 분의 진심, 오차 0.0그램입니다.','제 무게요? 4.2킬로그램이었습니다. 매일 기억하고 있습니다.']))});}
  m.spots=[{x:7,y:20,w:2,h:1,run:saveTalk},{x:3,y:20,w:1,h:1,run:climbTalk}];m.spots.push({x:10,y:10,w:3,h:1,run:()=>F.scale&&shopTalk(2)},{x:14,y:10,w:3,h:1,run:()=>F.scale&&smithTalk(2)});
  if(F.scale)m.foes=[[['maskcoon'],14,20],[['mouse'],24,20],[['octo'],14,5],[['maskcoon','mouse'],24,5],[['octo','maskcoon'],16,22]];
  m.chests=[{id:'m1',x:25,y:22,item:'tonic',n:2},{id:'m2',x:13,y:4,gold:400},{id:'m3',x:38,y:20,item:'ward',n:3}];
  ticket(m,'t3',2,23);
  if(F.gacha==='friend')m.npcs.push({sheet:'gacha',x:32,y:23,big:true,run:gachaChat});else{m.objs.push({n:'gachaoff',x:31,y:21,b:24*TS});paint(m,'block',31,23,2,1);m.spots.push({x:31,y:23,w:2,h:1,run:machineTalk});}
  if(!F.scale)m.boss={id:'scale',x:10,y:13,zone:[7,10,2,7],run:scaleScene};
  else if(!F.stolen&&!F.dori)m.boss={id:'dori',x:23,y:13,hide:1,zone:[21,10,2,7],run:theftScene};
  else if(F.stolen&&!F.dori)m.boss={id:'dori',x:35,y:20,zone:[33,18,5,3],run:doriScene};
  m.exits=[{x:18,y:0,w:3,h:1,to:'vault',tx:19,ty:27,dir:1,half:1}];
  if(!F.dori)m.door={x:18,y:2,w:3,h:1,run:()=>say('','"기억 창고. 관계자 외 출입 금지."\n커다란 자물쇠가 걸려 있다.')};return m;},
 vault(){const m=newMap(40,30);m.name='기억 창고';m.bgm='vault';m.floor=[0,19];m.pathShiftY=7;m.dark=true;m.tint='rgba(20,30,96,.44)';const F=G.S.flags;
  const rs=[[19,22,2,8],[8,22,13,2],[8,12,2,12],[8,12,24,2],[30,12,2,12],[24,22,8,2],[19,4,2,10],[19,0,2,5]],cl=[[4,18,8,8],[26,18,9,8],[14,10,12,7],[4,8,9,6],[27,8,9,6],[14,1,12,6],[17,23,8,4]];
  rs.forEach(q=>paint(m,'path',...q));put(m,'saveStatue',22,23);
  [[15,10],[17,10],[22,10]].forEach(([x,y],i)=>{put(m,'shelfC',x,y);m.spots.push({x,y:y+1,w:2,h:1,run:()=>shelfTalk(i+1)});});
  [[5,9],[34,9],[33,24]].forEach(([x,y],i)=>{if(!F['jar'+(i+1)]){put(m,'jar1',x,y);m.spots.push({x,y,w:1,h:1,jar:i+1,run:()=>jarTalk(i+1,x,y)});}});
  if(!F.shelves)m.door={x:18,y:7,w:4,h:1,run:()=>say('','유리문이 닫혀 있다.\n"잘못 놓인 병 세 개를 제자리에 놓으면 열립니다. - 먹물이"')};
  wild(m,97,rs,cl,['shelfA','shelfB','shelfC'],['potA','chestA'],['pebbleD']);
  m.foes=[[['owl'],9,20],[['debt'],13,23],[['owl','debt'],8,14],[['debt','debt'],27,13],[['owl','owl'],31,19],[['maskcoon','debt','mouse'],28,23]];
  m.chests=[{id:'v1',x:11,y:24,item:'dango',n:3},{id:'v2',x:35,y:12,item:'feather',n:2},{id:'v3',x:27,y:19,gold:600},{id:'v4',x:5,y:13,item:'skewer',n:3}];
  m.spots.push({x:22,y:24,w:2,h:1,run:saveTalk});ticket(m,'t2',4,25);
  if(!F.ink)m.boss={id:'ink',x:20,y:3,zone:[14,5,12,2],run:inkScene};else if(F.ink==='friend')m.npcs=[{sheet:'ink',x:16,y:3,big:true,run:()=>say('먹물이',pick(['지운 이름? 전부 외우고 있지. 그게 내 진짜 일이야.','하루, 루미, 도리. 안 지울게. 약속.']))}];
  m.exits=[{x:19,y:29,w:2,h:1,to:'market',tx:19,ty:3,dir:0},{x:19,y:0,w:2,h:1,to:'loft',tx:10,ty:15,dir:1,half:1}];return m;},
 loft(){const m=newMap(22,18);m.name='등불 마루';const F=G.S.flags;m.bgm='loft';m.floor=[11,19];m.pathShift=11;m.pathShiftY=7;m.dark=true;m.tint=F.ch2end?'rgba(8,6,30,.62)':'rgba(70,30,10,.3)';
  paint(m,'path',10,11,2,7);paint(m,'path',5,4,12,8);[['lampR',4,4],['lampR',4,7],['lampR',4,10],['lampR',17,4],['lampR',17,7],['lampR',17,10],['lampR',8,2],['lampR',13,2],['bearStone',10,1],['shelfA',6,2],['shelfB',14,2]].forEach(q=>put(m,...q));put(m,'saveStatue',15,12);
  decorate(m,103,(x,y)=>(x>3&&x<18&&y>1&&y<15)||((x===10||x===11)&&y>=10)||((x===9||x===12)&&y>=10&&y<17),['crag','crag2'],['potA','crateB'],['pebbleD']);
  m.spots=[{x:15,y:13,w:2,h:1,run:saveTalk}];
  if(!F.mung)m.boss={id:'mung',x:11,y:6,zone:[4,8,14,3],run:mungScene};else if(!F.gmung)m.boss={id:'gmung',x:11,y:6,zone:[4,8,14,3],run:gmungScene};else m.npcs=[{sheet:'mung',x:11,y:5,big:true,run:()=>say('뭉치',F.gmung==='friend'?pick(['허리가 이렇게 가벼운 건 천 년 만이구먼.','다음 장사는 뭘로 할까. 빵집? 그 집 옆이면 장사가 안되겠지.']):'...조용하구먼. 등불이 없으니 별이 보이네.')}];
  m.exits=[{x:10,y:17,w:2,h:1,to:'vault',tx:19,ty:2,dir:0,half:1}];return m;},
});
OBJ.pinkRound=OBJ.round;
// 별마루 마을 서쪽에 고갯길을 낸다
{const old=MAPS.village;MAPS.village=()=>{const m=old(),F=G.S.flags;m.exits.push({x:0,y:11,w:1,h:2,to:'pass',tx:41,ty:10,dir:2});
  if(!F.ending)m.door={x:0,y:11,w:2,h:2,hide:1,run:()=>say('','서쪽 고갯길은 안개로 막혀 있다.\n(1장을 끝내면 지나갈 수 있다.)')};
  else if(!F.ch2)m.boss={id:'lumi',x:4,y:11,zone:[2,10,2,4],run:ch2Start};return m;};}
// ── 문: 조건을 채울 때까지 막힌 길 ──
function setDoor(){const d=M.door;if(!d)return;paint(M,'block',d.x,d.y,d.w,d.h);M.spots.push({x:d.x,y:d.y,w:d.w,h:d.h,door:1,run:d.run});}
function openDoor(){const d=M.door;if(!d)return;for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)M.block[(d.y+j)*M.w+d.x+i]=0;M.spots=M.spots.filter(s=>!s.door);M.door=null;G.shake=10;sfx('impact',.8);}
function drawDoor(cx,cy){const d=M.door;if(!d||d.hide)return;const x=d.x*TS-cx,y=(d.y-1)*TS-cy,w=d.w*TS;g.fillStyle='#231a38';g.fillRect(x,y,w,TS*2);for(let i=0;i<d.w;i++){g.fillStyle=M.id==='vault'||d.wet?'rgba(150,210,255,.45)':'#6a4a34';g.fillRect(x+i*TS+3,y+4,TS-6,TS*2-8);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x+i*TS+8,y+8,6,TS*2-18);}star(x+w/2,y+TS,12,'#ffd866');}
// ── 지금 할 일 ──
function objective2(){const F=G.S.flags;if(F.ch2end)return ch3Goal();if(F.mung)return'그믐 뭉치 마주하기';if(F.ink)return'등불 마루에서 주인 만나기';if(F.shelves)return'창고 안쪽으로 들어가기';if(F.dori)return M&&M.id==='vault'?'기억 병 세 개를 제자리에':'야시장 북쪽 기억 창고로';if(F.stolen)return'동쪽 뒷골목으로 도둑 쫓기';if(F.scale)return'야시장 둘러보기';if(F.momMet)return'마을 우물 들여다보기';if(F.ch2)return'루미의 고향, 달무리 마을로';return'서쪽 고갯길로 가기 (2장)';}
// ── 1. 산 너머로 ──
async function ch2Start(){const F=G.S.flags;delete M.boss;await fadeTo(1);await say('','별등이 다시 켜지고, 사흘이 지났다.');await fadeTo(0);
 await say('루미','하루! 여기야, 여기!');await say('루미','나 이제 집에 가 보려고. 엄마한테 별등 켰다고 자랑해야 하거든!');await say('루미','...저기, 있잖아. 같이 갈래? 우리 엄마 빵 진짜 맛있어.');await say('하루','갈래.');await say('루미','0.1초 만에 대답했어! 빵 때문이지? 빵 때문이구나!');
 F.ch2=1;healAll();await say('','2장  그믐 야시장\n서쪽 고갯길을 넘어 달무리 마을로 가자.');save();}
// ── 2. 어서 오세요, 손님 ──
async function momScene(){const F=G.S.flags;delete M.boss;P.dir=2;await say('루미','저기야! 저 빵집! 냄새 나지? 나지?');await say('루미','엄마! 나 왔어! 별등 봤지? 나랑 하루가 직접...');
 await say('빵집 주인','어머, 어서 오세요. 처음 보는 손님이네요.');bgm(null);await wait(50);await say('루미','...엄마?');await say('빵집 주인','멀리서 오셨나 봐요. 이건 서비스예요.\n이상하게 매일 하나씩 더 굽게 되네요. 먹을 사람도 없는데.');
 await say('','별 모양 빵이다.\n루미가 제일 좋아하는 빵이다.');G.S.items.bread=(G.S.items.bread||0)+3;await say('루미','......');await say('루미','하루. 나... 투명해진 거 아니지?');await say('하루','아니야. 여기 있어.');
 await fadeTo(1,30);F.momMet=1;await say('','마을 사람 누구도 루미를 기억하지 못했다.\n모두의 주머니에는 하나같이 까만 표가 들어 있었다.');await say('','"그믐 야시장. 가장 무거운 것 하나를 맡기면 소원 하나."');
 enterMap('moon',19,12,0);await fadeTo(0,30);await say('루미','야시장... 달이 없는 밤에만 열린대. 우물 속에서.');await say('루미','오늘이 그믐이야. 하루, 나 저기 가 봐야겠어.');save();}
async function momTalk(){const F=G.S.flags;if(F.ch2end){await say('루미 엄마',pick(F.ch3end?['어젯밤에 그이 얘기를 열두 개나 했어. 아직 천 개쯤 남았는데.','그이는 노래를 정말 못했거든. 루미도 닮았어. 정말 다행이지?','이제 별등은 졸린 사람부터 끄기로 했어. 어제는 도리가 이겼지.']:['하루도 밥 먹고 가! 아니, 자고 가! 아니, 그냥 여기 살아!','우리 딸 얘기 들었지? 별등을 두 개나 켰대요. 두 개나!','도리는 빵을 너무 빨리 먹어. 접시까지 먹을까 봐 걱정이야.']));sfx('heal');healAll();return;}
 if(F.momMet){await say('빵집 주인','아직 안 주무셨어요? 저도 잠이 안 와서요.\n뭘 기다리는 것 같은데... 뭘 기다리는지 모르겠네.');return;}return momScene();}
async function granTalk(){await say('할머니',G.S.flags.ch2end?'아이고 루미야! 이 할미가 너를 잊다니, 꿀밤 한 대 맞아야지!':'소원을 빌었더니 가슴이 가벼워졌어. 그런데 말이다...\n가벼운 게 꼭 좋은 건 아니더구나.');}
async function fisherTalk(){await say('낚시꾼',G.S.flags.ch2end?'물고기를 놓쳐도 괜찮아. 놓친 걸 기억하면 다음엔 잡거든.':'우물에 낚싯대를 넣어 봤지. 등불이 걸려 올라오더군.\n위에는 등불이 없는데 말이야.');}
async function bardTalk(){await say('악사',G.S.flags.ch2end?'새 노래야. 제목은 "늦었지만 다녀왔습니다".':'노래 한 곡이 통째로 기억 안 나. 누가 좋아하던 노래였는데...\n누구였지?');}
async function wellTalk(){const F=G.S.flags;if(!F.momMet)return say('','깊은 우물이다. 하늘이 비쳐 보인다.');if(!F.wellSeen){F.wellSeen=1;await say('','우물에 비친 하늘에만 등불이 켜져 있다.\n멀리서 북소리와 웃음소리가 들린다.');await say('루미','어라? 나만 비치네. 하루, 좀 더 이쪽으로 와 봐.');await say('하루','...와 있는데.');await say('루미','에이, 각도 탓인가?');}
 const c=await choose([{label:'아직'},{label:'우물로 뛰어든다'}],{x:200,y:200,w:290});if(c!==1)return;if(!F.scale){await say('루미','하나, 둘, 셋 하면 뛰는 거야. 하나, 둘...');await say('하루','셋.');await say('루미','아직 둘이었잖아아아아!');}
 sfx('whoosh',.7);await fadeTo(1);enterMap('market',5,21,0);await fadeTo(0);if(!F.marketIn){F.marketIn=1;await say('루미','우와... 우물 속에 시장이 통째로 있어!');await say('루미','...좋아하면 안 되는데. 꼬치 냄새 좋다.');save();}}
async function climbTalk(){const c=await choose([{label:'그만두기'},{label:'우물 위로 올라간다'}],{x:200,y:200,w:320});if(c!==1)return;sfx('whoosh');await fadeTo(1);enterMap('moon',14,16,0);await fadeTo(0);}
// ── 3. 그믐 야시장: 저울이 ──
const MEMO={frog:['꿀꺽이의 노래','개구리랑 노래하던 기억. 이상하게 웃음이 난다.'],name:['처음 만든 무기의 이름','첫 무기에 붙인 이름. 손이 먼저 기억한다.'],elder:['촌장님 얼굴','늘 문 앞에서 기다려 주던 얼굴.']};
async function scaleScene(){const F=G.S.flags,S=G.S;await say('저울이','정지. 입장료는 기억 하나입니다.\n가벼운 것도 괜찮습니다. 가벼운 기억은 없습니다만.');await say('루미','기억을 내라고?! 그런 게 어딨어!');await say('저울이','여기 있습니다. 먼저, 진심인지 달아 보겠습니다.\n거짓은 0.1그램도 통과할 수 없습니다.');
 if(await startBattle(['scale'])!=='win')return;F.scale=who();delete M.boss;await say('저울이',F.scale==='friend'?'측정 완료. 두 분의 진심... 접시가 모자랍니다.\n그리고 제 무게도 재 주셨습니다. 처음입니다.':'측정 완료... 힘도 진심의 일종으로 인정합니다. 아야.');
 await say('저울이','...이상하군요. 두 분을 달았는데, 눈금은 한 분 무게입니다.\n접시가 고장 났나 봅니다. 천 년 만에요.');await say('저울이','그래도 입장료는 규칙입니다.\n맡긴 기억은 나갈 때 찾을 수 있습니다. 찾으러 온다면요.');const ks=Object.keys(MEMO);const i=await choose(ks.map(k=>({label:MEMO[k][0],desc:MEMO[k][1]})),{x:170,y:150,w:330,cancel:false});F.memo=ks[i];if(F.memo==='name'){const w=S.weps[1]||S.weps[0];w.memo=1;}
 sfx('spirit',.7);G.flash=1;await wait(40);await say('','머릿속에서 무언가가 살짝 빠져나갔다.\n...뭐였더라?');await say('루미','하루, 괜찮아? 뭐 맡겼어?');await say('하루',{frog:'글쎄. ...근데 개구리가 노래를 해?',name:'글쎄. ...내 첫 무기, 이름이 뭐였지?',elder:'글쎄. ...마을에 그, 수염 난 분 있잖아. 누구더라?'}[F.memo]);await say('루미','......빨리 끝내고 찾으러 오자. 꼭.');enterMap('market',8,13,3);save();}
// ── 4. 도둑 도리 ──
async function theftScene(){const F=G.S.flags;delete M.boss;await say('루미','꼬치 하나만 먹고 가면 안 돼? 딱 하나만... 어?');sfx('whoosh');G.flash=.6;M.npcs.push({img:'dori',x:24,y:13,dir:2});await wait(24);await say('가면 쓴 아이','와, 이 무기 진짜 좋다! 잠깐만 빌릴게!');await say('하루','...내 무기.');await say('가면 쓴 아이','안녕~!');
 F.stolen=1;for(let i=0;i<34;i++){const n=M.npcs[M.npcs.length-1];n.x+=.28;n.dir=3;await wait(1);}M.npcs.pop();healClamp();await say('루미','도둑이야!! 동쪽으로 갔어! 뒷골목이야!');await say('','무기 주머니를 통째로 도둑맞았다!\n바닥에 떨어진 나뭇가지를 주웠다. ...왠지 그립다.');
 M.boss={id:'dori',x:35,y:20,zone:[33,18,5,3],run:doriScene};bgm('lumi');save();}
async function doriScene(){const F=G.S.flags;await say('가면 쓴 아이','헉, 헉... 너희 왜 이렇게 빨라?!\n잠깐잠깐! 훔친 거 아니야! 빌린 거야! 허락만 안 받았어!');await say('루미','그걸 훔쳤다고 해.');await say('가면 쓴 아이','...와. 너 똑똑하다.');await say('가면 쓴 아이','하지만 공짜로는 못 돌려줘. 이 도리 님을 잡으면 생각해 볼게!');healAll();
 const r=await startBattle(['dori'],{canLose:1});F.metDori=r==='win'?who():'lose';healAll();delete M.boss;bgm('market');
 if(r==='lose'){await say('도리','이겼다! ...어라. 야, 괜찮아? 야?\n나 이렇게까지 하려던 건 아닌데...');await say('도리','미안. 무기 돌려줄게. 이거 꼬치도 먹어. 이건 진짜 산 거야.');}
 else if(F.metDori==='friend'){await say('도리','...너희 이상해. 도둑한테 이름을 물어보고.');await say('도리','아무도 안 물어봐. 나도 가끔 까먹을 뻔해.');}
 else await say('도리','항복, 항복! 맞는 건 익숙한데 너희는 진짜 아프다!');
 delete F.stolen;sfx('coin');await say('','무기를 돌려받았다!');await say('루미','우린 마을 사람들 기억을 찾으러 왔어. 기억이 어디 있는지 알아?');await say('도리','기억 창고? 알지. 뒷문 열쇠도 있지. ...빌린 거야!');await say('루미','빌렸구나.');await say('도리','데려다줄게. 대신 나도 갈래. 거기 나도 맡긴 게 있대.\n뭔지는 모르겠지만. 하하! 웃기지?');await say('하루','...같이 가자.');
 await say('도리','앞은 내가 설게! 나 엄청 튼튼하거든. 솥뚜껑도 있고!\n이건 진짜로 빌린 거야.');F.dori=1;P.trail=P.trail.map(()=>[P.x,P.y,0]);openDoor();healAll();sfx('power');await say('','도리가 동료가 되었다! (탱커)\n"여기 봐라!"를 쓰면 도리가 공격을 전부 대신 맞는다.\n야시장 북쪽, 기억 창고의 문이 열렸다.');save();}
// ── 5. 기억 창고 ──
const JARS=[['젖은 손','새벽 강가. 팽팽한 줄. "아빠, 놓쳤어요!"\n"괜찮다. 놓친 놈이 제일 크지." 둘이 한참 웃는다.'],['여섯 줄','여섯 개의 줄을 튕긴다. 손끝이 아프다.\n맨 앞줄의 여자아이가 박자를 틀리며 박수를 친다.'],['촛불 일곱 개','커다란 식탁. 턱이 겨우 닿는다. 촛불이 일곱 개.\n후우. 누군가 머리를 쓰다듬는다. 손에서 밀가루 냄새가 난다.']];
const SHELF=['7번 선반. "늘 손이 젖어 있던 손님."','12번 선반. "손끝에 굳은살이 박인 손님."','30번 선반. "계산대에 턱이 겨우 닿던 손님."'];
async function jarTalk(n,x,y){const F=G.S.flags;sfx('spirit',1.3);await fadeTo(.75);await say('',JARS[n-1][1]);await fadeTo(0);F['jar'+n]=1;M.objs=M.objs.filter(o=>!(o.n==='jar1'&&o.x===x&&o.y===y));M.block[y*M.w+x]=0;M.spots=M.spots.filter(s=>s.jar!==n);sfx('secret');await say('',`기억 병 "${JARS[n-1][0]}"을(를) 챙겼다. 주인에게 맞는 선반에 놓자.`.replace('을(를)',jong(JARS[n-1][0])?'을':'를'));if(n===3)await say('도리','밀가루 냄새... 이상하다. 나 이거 아는 것 같아. ...아니야, 배고파서 그래!');save();}
async function shelfTalk(n){const F=G.S.flags;if(F['put'+n])return say('',SHELF[n-1]+`\n"${JARS[n-1][0]}" 병이 편안하게 빛난다.`);await say('',SHELF[n-1]+'\n빈자리가 하나 있다.');const have=[1,2,3].filter(k=>F['jar'+k]&&!F['put'+k]);if(!have.length)return;
 const i=await choose([{label:'그만두기'},...have.map(k=>({label:JARS[k-1][0]}))],{x:200,y:150,w:260});if(i<1)return;if(have[i-1]!==n){sfx('fail');G.shake=6;await say('','병이 부르르 떨더니 손으로 되돌아왔다.\n소란을 듣고 누가 날아온다!');await startBattle(['owl']);return;}
 F['put'+n]=1;sfx('secret');G.flash=.5;const c=[1,2,3].filter(k=>F['put'+k]).length;await say('',`병이 제자리를 찾았다! (${c}/3)`);if(c===3){F.shelves=1;openDoor();await say('','스르르릉... 북쪽 유리문이 열렸다!');}save();}
async function inkScene(){const F=G.S.flags;await say('먹물이','선반을 맞춘 게 너희야? 천 년 만에 처음이네.');await say('먹물이','찾으러 왔다고? 맡긴 사람은 맡긴 것도 잊어. 그래서 아무도 안 와.\n그러니까 이름은 지워 두는 게 편해. 너희 것도.');await say('도리','저 아저씨 먹물 쏜다! 글자 안 보여도 순서만 기억해!');
 if(await startBattle(['ink'])!=='win')return;F.ink=who();delete M.boss;bgm('vault');await say('먹물이',F.ink==='friend'?'하루, 루미, 도리... 이런. 지우려다 외워 버렸네.':'손이 여덟 개인데도 졌네... 그래. 가져가. 찾으러 온 사람이 이긴 거야.');
 if(F.ink==='friend'){M.npcs=[{sheet:'ink',x:16,y:3,big:true,run:()=>say('먹물이','저 병들... 천천히 봐. 무거우니까.')}];paint(M,'block',15,3,2,1);}
 await say('먹물이','그런데 하루... 하루라. 장부에 그 이름이 벌써 하나 있던데.\n글씨까지 똑같아. 전에도 왔었나?');await say('하루','...처음이야.');await say('먹물이','달무리 마을 거라면... 저기, 맨 위 선반이야. 전부 같은 날 들어왔어.');bgm('sad');await fadeTo(.8,30);await say('','선반 가득 병이 놓여 있다. 이름표마다 "달무리 마을".\n손을 대자, 병마다 같은 이야기가 들린다.');
 await say('빵집 주인','우리 딸이 별을 찾겠다고 혼자 나갔어요.\n소원이요? 그 애가 무사히 돌아오게 해 주세요.');await say('저울이','값은 가장 무거운 것 하나입니다.');await say('빵집 주인','...그럼, 그 애 기억이겠네요.');await wait(40);await say('빵집 주인','괜찮아요. 돌아오기만 하면 돼요.');
 await say('할머니','루미가 무사하게 해 주시우.');await say('낚시꾼','그 꼬마, 다치지만 않게 해 줘.');await say('악사','루미가 길을 잃지 않게.');await say('','마을 사람 전부가 같은 소원을 빌었다.\n그래서 전부, 루미를 잊었다.');await fadeTo(0,30);
 await say('루미','......');await wait(40);await say('루미','나, 혼자서 잘 온 줄 알았는데.');await wait(30);await say('하루','...찾으러 가자.');await say('루미','...응. 돌려받을 거야. 전부 다.');await say('도리','(...좋겠다. 저렇게 많은 사람이.)');bgm('vault');await say('','북쪽 계단이 등불 마루로 이어진다.');save();}
// ── 6~7. 등불 마루 ──
async function mungScene(){const F=G.S.flags;await say('뭉치','어서 오시게, 손님. 야시장 주인 뭉치라네.\n환불은 안 되지만 차는 드리지.',{top:1});await say('루미','마을 사람들 기억을 돌려줘요!',{top:1});await say('뭉치','보게, 장부. 값도 맞고 도장도 맞아. 자네는 무사히 돌아왔고.\n거래는 정당했네.',{top:1});await say('뭉치','게다가 기억을 돌려주면 등불이 꺼져. 이 등불은... 꺼지면 안 돼.',{top:1});await say('도리','...뭉치 아저씨. 내 건 뭐였어?',{top:1});await wait(40);await say('뭉치','......',{top:1});await say('뭉치','영업 끝났네. 나가 주시게.',{top:1});
 G.shake=8;sfx('impact');await wait(20);if(await startBattle(['mung'])!=='win')return;F.mung=who();bgm(null);await say('뭉치',F.mung==='friend'?'...천 년 동안 장부 맨 앞장을 물어본 손님은 없었는데.':'허허... 늙었구먼, 나도. 알겠네. 말해 주지.');
 await say('뭉치','옛날에 산 너머 마을 하나가 비었네. 떠나기 싫은 사람들이 떠나야 했지.\n너무 슬퍼서, 고향의 기억을 나한테 맡겼어.');await say('뭉치','나는 약속했네. "찾으러 올 때까지 등불을 켜 두겠다"고.');await say('뭉치','그런데 아무도 안 왔어. 당연하지. 맡긴 것도 잊었으니까.\n...하하. 천 년이 걸려서야 알았지 뭔가.');await say('도리','그 마을이... 혹시...');
 M.boss={id:'gmung',x:11,y:6,zone:[4,8,14,3],run:gmungScene};save();P.y=Math.max(P.y,10*TS);G.shake=18;sfx('impact',.6);await say('','쨍그랑! 쨍그랑! 쨍그랑!\n창고의 병이 한꺼번에 깨지기 시작했다!');await say('루미','주인 없는 기억들이... 아저씨한테 몰려가고 있어!');G.flash=1.4;await wait(40);await gmungScene();}
async function gmungScene(){const F=G.S.flags;await say('그믐 뭉치','오늘도... 등불을... 켜야지...\n누가... 올지도... 모르니까...',{top:1});await say('도리','아저씨! 정신 차려! 나야, 도리!',{top:1});await say('도리','하루, 루미. 부탁이야. 저 아저씨, 나한테 매일 밥 줬어.\n내가 앞에 설게. 이번엔... 아무도 안 잃어버릴 거야.',{top:1});healAll();sfx('heal');
 if(await startBattle(['gmung'])!=='win')return;F.gmung=who();delete M.boss;bgm('loft');G.flash=1.2;
 if(F.gmung==='friend'){await say('뭉치','...왔구나. 손님이... 정말로 왔어.');await say('도리','응. 늦어서 미안. 많이 기다렸지.');await say('뭉치','아니다. 이제... 기다리지 않아도 되겠구나.');await say('','뭉치가 스스로 등불을 하나씩 끈다.\n마지막 등불은 도리가 껐다. 후우.');}
 else{await say('','마지막 등불이 꺼졌다.\n뭉치가 빈 마루에 혼자 앉아 있다.');await say('하루','...이거. 떨어뜨리셨어요.');await say('뭉치','장부인가. ...가져가게. 이제 적을 것도 없으니.');}
 sfx('secret');await say('','수천 개의 불빛이 하늘로 떠올라, 저마다의 주인을 찾아 날아간다.');const mm=MEMO[F.memo||'frog'][0];await say('',`작은 불빛 하나가 하루의 이마에 내려앉았다.\n"${mm}"의 기억이 돌아왔다!`);await say('하루',{frog:'...개굴~ 라라라 개굴~',name:'아! "낡은 검"! ...생각보다 평범한 이름이었네.',elder:'촌장님! 촌장님 얼굴이었어! ...수염 난 분이라고 해서 죄송해요.'}[F.memo||'frog']);
 F.ch2end=1;G.S.weps.forEach(w=>delete w.memo);save();await ch2Ending();}
async function ch2Ending(){const F=G.S.flags,S=G.S;await fadeTo(1,40);enterMap('moon',19,12,1);M.title=0;bgm('sad');await wait(30);await fadeTo(0,40);await say('빵집 주인','어서 오세...');sfx('impact',1.6);G.shake=4;await say('','빵 쟁반이 떨어졌다.');await wait(50);await say('루미 엄마','......');await say('루미 엄마','...왜 이렇게 늦었어.');await wait(30);await say('루미','다녀왔습니다.');await wait(40);
 bgm('ending2');await say('','그날 저녁, 달무리 마을에서는 별 모양 빵이 백 개쯤 구워졌다.\n도리가 서른 개를 먹었다.');await fadeTo(1,40);enterMap('ruins',18,8,1);M.title=0;M.foes=M.foes.filter(f=>Math.hypot(f.hx-18*TS,f.hy-8*TS)>400);M.npcs.push({img:'lantern',x:18,y:6,dir:0,run:()=>say('','홍등이가 환하게 타오른다.')});await wait(20);await fadeTo(0,40);
 await say('','그날 밤, 잊힌 마을.\n홍등이가 도리를 보더니 불을 환하게 켠다.');await say('','"늦었잖아. 어두워지기 전에 오라고 했지."');await wait(40);await say('도리','...아.');await say('도리','여기, 우리 집이었구나.');await wait(30);await say('도리','나, 이 마을 마지막 아이였어. 다 떠날 때 혼자 숨어 있었거든.\n숨바꼭질인 줄 알고. ...하하. 진짜 잘 숨었지?');await say('루미','도리...');await say('도리','괜찮아! 이제 찾았잖아. 너희가 술래 했네!');
 if(F.scare==='friend')await say('허수','어? 그 솥뚜껑... 너 나한테 돌 던지고 도망가던 꼬마지!\n...살아 있었네. 다행이다. 진짜 다행이다.');
 await say('도리','아 맞다. 뭉치 아저씨 장부, 심심해서 넘겨 봤는데 이상한 게 있어.');bgm(null);await say('','"손님이 물음. 곰처럼 생긴 숲의 대장에게 줄 선물이 있느냐고."\n"별씨앗이 맛있다고 알려 주면 된다고 답함."');await say('루미','쿵쿵이한테 별씨앗을 먹으라고 시킨 사람이 있었어...?');await say('도리','서명도 있어. 여기.');await fadeTo(1,30);sfx('impact',.5);
 await layer({t:0,update(){this.t++;if(this.t>120&&hit.ok)this.close();},draw(){g.fillStyle='#000';g.fillRect(0,0,640,480);g.globalAlpha=clamp((this.t-30)/50,0,1);text('"하루"',320,200,{align:'center',size:48,color:'#d8323a'});g.globalAlpha=1;}});
 if(F.scare||F.gacha)await say('루미',F.gacha?'너랑 똑같이 생긴, 안 웃는 애... 꽝이가 말했던 그 애야?':'허수가 말했던... 너랑 똑같이 생긴, 안 웃는 애...?');
 await layer({t:0,update(){this.t++;if(this.t>90&&hit.ok)this.close();},draw(){g.fillStyle='#08061a';g.fillRect(0,0,640,480);for(let i=0;i<14;i++){const x=60+i*41,y=110+Math.sin(G.t/30+i)*10+(i%3)*22;glow(x,y,22,'255,160,80',.5);}text('그믐 야시장',320,190,{align:'center',size:48,color:'#ffb347'});text('2장 끝',320,254,{align:'center'});text(`레벨 ${S.lv}   싸워 이긴 몬스터 ${S.kills}   친구 ${S.friends}`,320,310,{align:'center',small:1});if(!F.gacha)text('야시장 뒷골목에서 이상한 소리가 난다...',320,344,{align:'center',small:1,color:'#ff8ae0'});if(this.t>90)text('확인 키를 누르면 계속 돌아다닐 수 있어요',320,410,{align:'center',small:1,color:'#a9a6c4'});}});
 await fadeTo(1,30);await interlude(2);enterMap('moon',19,12,1);healAll();save();await fadeTo(0,30);if(!F.star2){F.star2=1;await say('루미','하루! 우리 마을 별씨앗에도 글씨가 있어! 이거 봐!');await paper('"나를 잊지 말아 줘."','같은 종이. 같은 연필. 같은 글씨.');await say('루미','...별등 마을마다 하나씩 있는 거야? 누가 쓴 거지?');await say('하루','......');save();}}
// ── 야시장 놀거리 ──
const pay=n=>{const S=G.S;if(S.gold<n)return false;S.gold-=n;sfx('coin');return true;};
const giveItem=async(k,n)=>{G.S.items[k]=(G.S.items[k]||0)+n;sfx('secret');await say('',`${ITEMS[k].name} ${n}개를 얻었다!`);};
// 뽑기 한 번의 결과. 한 번 뽑기와 연속 뽑기가 같은 확률을 쓴다
function gachaRoll(){const S=G.S,F=S.flags,r=Math.random();if(r<.3){F.blanks=(F.blanks||0)+1;return{blank:1,name:'꽝',n:1,c:'#77748a',tk:!F.p_t1&&(F.blanks>=3||Math.random()<.34)};}
 if(r<.62){const k=r<.5?pick(['skewer','tonic','dango']):'ward';S.items[k]=(S.items[k]||0)+1;return{name:ITEMS[k].name,n:1,c:k==='ward'?'#5caaf0':'#ff8ae0'};}
 if(r<.9){const k=pick(['shell','dust','mask','coin','inkd','quill','bill']),n=2+(Math.random()*2|0);S.mats[k]=(S.mats[k]||0)+n;return{name:MATS[k],n,c:'#7ed474'};}S.gold+=300;return{name:'골드',n:300,c:'#ffce52',big:1};}
async function gachaTalk(){const S=G.S,F=S.flags;await say('손님','뽑기 한 번에 60골드! 꽝도 있지만 꽝도 추억이지!'+(F.gacha==='friend'?'\n(기계 옆에서 꽝이가 응원하고 있다.)':''));let at=1;for(;;){const d='가진 돈: '+S.gold+' G',all=Math.min(100,S.gold/60|0);at=await choose([{label:'그만두기'},{label:'뽑는다',right:'60 G',off:S.gold<60,desc:d},{label:'10번 연속',right:'600 G',off:S.gold<600,desc:d},{label:'있는 돈 다!',right:all+'번',off:!all,desc:d+` (한 번에 100번까지, ${all*60} G)`}],{x:300,y:180,w:326,start:at});if(at<1)return;if(at>1){await gachaMany(at===2?10:all);continue;}pay(60);const q=gachaRoll(),blank=q.blank;save();
  await layer({t:0,update(){this.t++;if(this.t%8===0&&this.t<40)sfx('move',1+this.t/60);if(this.t===48)sfx(blank?'fail':'power');if(this.t>70)this.close();},draw(){box(220,110,200,200);const x=320+(this.t<48?Math.sin(this.t/2)*6:0);g.fillStyle='#fff';g.beginPath();g.arc(x,210,44,0,7);g.fill();g.fillStyle=blank&&this.t>=48?'#77748a':'#ff8ae0';g.beginPath();g.arc(x,210,44,3.1416,0);g.fill();g.fillStyle='#2a1a2a';g.fillRect(x-44,207,88,6);if(this.t>=48)text(blank?'꽝':'당첨!',320,266,{align:'center',color:blank?'#b9b5d8':'#ffe27a'});}});
  if(q.tk){await say('','"꽝". ...어? 캡슐 안에 찢어진 표가 들어 있다.');await ticketTalk('t1');}else if(blank)await say('','"꽝". 아무것도 없다. ...어디선가 한숨 소리가 들린 것 같다.');else{sfx('secret');await say('',q.big?'대박! 300골드가 나왔다!':`${q.name} ${q.n}개를 얻었다!`);}save();}}
// 연속 뽑기: 캡슐이 차례로 열리고, 아래에 얻은 것이 모인다. 확인을 누르면 한꺼번에 연다
async function gachaMany(n){const S=G.S;pay(60*n);const R=[];let tk=0;for(let i=0;i<n;i++){const q=gachaRoll();if(q.tk&&!tk)tk=q.tk=1;else q.tk=0;R.push(q);}save();
 const cols=n<=10?5:20,r=n<=10?24:11,gx=528/cols,gy=n<=10?62:27,gap=n<=10?9:n<=40?4:2;
 await layer({noTap:1,tapAt(){hit.ok=true;},t:0,k:0,done:0,update(){this.t++;if(this.k<n){if(this.t>20&&(hit.ok||hit.no)){this.k=n;sfx('secret');}else if(this.t>20&&this.t%gap===0){const q=R[this.k++];if(q.big){sfx('secret');G.shake=5;}else sfx(q.blank?'move':'ok',q.blank?.6:1+this.k%8*.06);}if(this.k>=n)this.done=this.t;}else if(this.t>this.done+15&&(hit.ok||hit.no)){sfx('ok');this.close();}},
  draw(){box(24,14,592,452);text(`${n}번 연속 뽑기`,48,32,{color:'#ffd866'});text(`${this.k} / ${n}`,592,34,{small:1,align:'right'});
   for(let i=0;i<n;i++){const q=R[i],o=i<this.k,x=56+gx*(i%cols+.5),y=(n<=10?94:80)+(i/cols|0)*gy+(o?0:Math.sin(G.t/4+i)*2);if(o&&q.big)glow(x,y,r*2,'255,206,82',.7);g.fillStyle=o&&q.blank?'#4b4870':'#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=o?q.c:'#ff8ae0';g.beginPath();g.arc(x,y,r,3.1416,0);g.fill();g.fillStyle='#2a1a2a';g.fillRect(x-r,y-1,r*2,3);}
   const T={};for(const q of R.slice(0,this.k)){const e=T[q.name]=T[q.name]||{n:0,c:q.c,b:q.blank};e.n+=q.n;}Object.entries(T).sort((a,b)=>(a[1].b||0)-(b[1].b||0)).forEach(([m,e],i)=>{const x=i%2?328:48,y=226+(i>>1)*26;text(m,x,y,{small:1,color:e.b?'#b9b5d8':e.c});text(m==='골드'?'+'+e.n+' G':e.n+(e.b?'번':'개'),x+264,y,{small:1,align:'right'});});
   text(this.k<n?'확인(Z)을 누르면 한꺼번에 열기':`확인(Z)   남은 돈 ${S.gold} G`,320,428,{small:1,align:'center',color:'#ffd866'});}});
 if(tk){await say('','...어? 꽝 캡슐 하나에 찢어진 표가 들어 있다.');await ticketTalk('t1');}}
// 금붕어 건지기: 물고기가 동그라미 안에 왔을 때 누른다
async function fishTalk(){const S=G.S;await say('꼬마','금붕어 건지기! 한 판에 40골드! 뜰채는 세 번이면 찢어져!');const c=await choose([{label:'그만두기'},{label:'해 볼래!',right:'40 G',off:S.gold<40}],{x:330,y:200,w:296,start:1});if(c!==1)return;pay(40);let got=0,left=3;
 await layer({t:0,f:[0,1,2].map(i=>({y:150+i*54,x:rand(100,540),v:(i%2?-1:1)*(2.4+i*1.1),p:rand(0,6)})),msg:'동그라미에 들어왔을 때 확인!',update(){this.t++;if(this.end){if(++this.end>50)this.close();return;}for(const q of this.f){q.x+=q.v*(1+.5*Math.sin(this.t/25+q.p));if(q.x>560||q.x<80)q.v*=-1,q.x=clamp(q.x,80,560);}
   if(hit.ok&&this.t>20){left--;const h=this.f.find(q=>!q.got&&Math.abs(q.x-320)<30);if(h){got++;h.got=1;h.x=-999;h.v=0;sfx('power');this.msg='건졌다!';}else{sfx('fail');this.msg='놓쳤다!';}this.f=this.f.filter(q=>!q.got);if(!left||!this.f.length)this.end=1;}},
  draw(){box(40,70,560,280);g.fillStyle='#1d5f8a';g.fillRect(52,82,536,256);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++)g.fillRect((i*77+this.t*.6)%536+52,100+i*29,40,3);g.strokeStyle='#ffe27a';g.lineWidth=3;g.strokeRect(290,90,60,240);for(const q of this.f){g.save();g.translate(q.x,q.y);if(q.v>0)g.scale(-1,1);g.drawImage(IMG.fish,-20,-20,40,40);g.restore();}text(this.msg,320,362,{align:'center',color:'#ffd866'});text(`남은 뜰채 ${left}   건진 수 ${got}`,320,394,{align:'center',small:1});}});
 if(got===3){await say('꼬마','세 마리 다?! 전설의 손이다!');await giveItem('ward',2);await giveItem('dango',1);}else if(got===2)await giveItem('dango',1);else if(got===1)await giveItem('tonic',1);else await say('꼬마','괜찮아! 우리 형도 아홉 번 만에 성공했어!');save();}
async function teaTalk(){const S=G.S;await say('찻집 주인','수상한 물약 시음! 30골드. 효과는 나도 모르오.');const c=await choose([{label:'그만두기'},{label:'마신다',right:'30 G',off:S.gold<30}],{x:330,y:200,w:296,start:1});if(c!==1)return;pay(30);await wait(20);
 const q=pick([['꿀꺽. ...온몸이 가벼워졌다! 모두 회복되었다.',()=>{healAll();sfx('heal');}],['꿀꺽. ...머리가 맑아진다! 경험치 40을 얻었다.',()=>{S.exp+=40;sfx('power');}],['꿀꺽. ...딸꾹. 동전이 나왔다. 80골드를 얻었다.',()=>{S.gold+=80;sfx('coin');}],['꿀꺽. ...으엑. 배가 아프다. 체력이 절반이 되었다.',()=>{for(const k of crew())S[HPK[k]]=Math.max(1,Math.ceil(S[HPK[k]]/2));sfx('hurt');}],['꿀꺽. ...그냥 보리차였다.',()=>sfx('ok')]]);q[1]();await say('',q[0]);save();}
// ── 히든 보스: 꽝이 ──
function ticket(m,k,x,y){(m.parts=m.parts||[]).push({k,x,y});m.spots.push({x,y,w:1,h:1,run:()=>ticketTalk(k)});}
const tickets=()=>['t1','t2','t3'].filter(k=>G.S.flags['p_'+k]).length;
async function ticketTalk(k){const F=G.S.flags;if(F['p_'+k])return;F['p_'+k]=1;sfx('secret');const n=tickets();await say('',{t1:'찢어진 표의 왼쪽 조각이다. "당첨"의 "당"자가 보인다.',t2:'빈 선반 뒤에서 찢어진 표를 찾았다. "첨"자가 보인다.',t3:'우물 밑바닥에서 찢어진 표를 주웠다. 뒷면에 "뒷골목"이라고 적혀 있다.'}[k]+` (${n}/3)`);if(n===3)await say('','세 조각이 스르르 붙었다! 뒷골목에서 덜그럭 소리가 난다.');save();}
async function machineTalk(){const F=G.S.flags,S=G.S;if(F.gacha)return say('','텅 빈 뽑기 기계다. 더는 덜그럭거리지 않는다.');if(tickets()<3){await say('','고장 난 뽑기 기계다. 먼지가 천 년 치는 쌓였다.\n"표를 넣어 주세요"라고 적혀 있다.');return say('',`찢어진 표: ${tickets()}/3\n뽑기의 꽝 속, 우물 밑바닥, 기억 창고의 빈 선반 뒤...`);}
 if(!F.dori)return say('루미','표는 모았는데... 엄청 세 보여. 동료가 하나 더 있으면 좋겠다.');
 await say('도리','이 기계, 전기 안 들어오는데. ...근데 왜 돌아가?');const c=await choose([{label:'그만둔다'},{label:'붙인 표를 넣는다'}],{x:200,y:200,w:310});if(c!==1)return;bgm(null);sfx('coin');await wait(50);G.shake=12;sfx('impact',1.3);G.flash=1;
 if(!F.gachaSeen){F.gachaSeen=1;await say('꽝이','당첨! 당첨! 축하합니다! 상품은... 나야! 꽝! 꽝꽝꽝!');await say('꽝이','0%! 네가 날 뽑을 확률! 근데 뽑았네?\n그럼 숫자가 틀린 거야, 세상이 틀린 거야?');await say('도리','둘 다 이상한 것 같은데.');await say('꽝이','확인해 보자! 룰렛을 돌려서! 매 턴! 영원히!!');}else await say('꽝이','또 왔네! 확률이 또 틀렸어! 신난다!');healAll();sfx('heal');
 if(await startBattle(['gacha'])!=='win')return;F.gacha=who();F.try_gacha=0;
 if(F.gacha==='friend'){M.objs=M.objs.filter(o=>o.n!=='gachaoff');M.npcs.push({sheet:'gacha',x:32,y:23,big:true,run:gachaChat});await say('','하루는 기계 손잡이를 천천히 돌렸다. 드르륵.\n맨 밑바닥에 있던 캡슐이, 천 년 만에 굴러 나왔다.');await say('꽝이','나... 뽑힌 거야? 진짜로?');await say('하루','응. 당첨이야.');await wait(30);await say('꽝이','......이거, 1등 상품에 묶는 리본이거든. 난 필요 없어졌어.\n이미 뽑혔으니까.');gain('ribbon');if(!worn('ribbon'))S.acc[S.acc.length-1]='ribbon';healAll();sfx('secret');await say('','"1등 리본"을 얻었다!\n모두의 방어 +20, 전투마다 한 번 쓰러질 공격을 버틴다.');}
 else{await say('꽝이','삐... 삐빅... 계산 결과... 네가 이길 확률...');await say('꽝이','...100%였네. 하하. 처음부터.');await say('','캡슐이 열렸다. 안은 비어 있다.\n"...역시 꽝이네." 목소리가 작아졌다.');await wait(30);S.weps.push({id:'zero',q:100,enh:0});sfx('secret');await say('','기계가 멈춘 자리에 검 한 자루가 남았다.\n"0% 검"을 얻었다! (품질 100%, 강화에 실패해도 안 떨어진다)');}
 await say('꽝이',F.gacha==='friend'?'근데 너, 전에도 왔었잖아. 그때는 하나도 안 웃던데.':'...근데 너, 전에도 왔었잖아... 그때는... 하나도 안 웃던...');await say('하루','...?');bgm('market');save();}
async function gachaChat(){await say('꽝이',pick(['오늘의 당첨자는... 너! 내일도 너! 매일 너!','한숨 쉬는 손님한테 "꽝도 멋져!"라고 해 줬어. 웃더라!','0%는 "없다"가 아니라 "아직"이래. 내가 정했어.']));const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:'연습 시합. 이기면 경험치를 얻고, 져도 잃는 것이 없다.'}],{x:330,y:150,w:290});if(c!==1)return;await say('꽝이','룰렛 돌아간다아아!');const r=await rematch('gacha');await say('꽝이',r==='win'?'졌는데 왜 당첨된 기분이지?!':'이번엔 네가 꽝! 다음엔 당첨일지도!');}
// 연습 시합 (허수, 꽝이 공통): 이기면 경험치와 스킬 사용 횟수만 남는다
async function rematch(id){healAll();const S=G.S,before=JSON.stringify(S),k=tryKey(id);G.rematch=1;const r=await startBattle([id],{canLose:1});G.rematch=0;const won=r==='win'?{lv:S.lv,exp:S.exp,pts:S.pts,uses:S.uses,moon:S.moon,moonUse:S.moonUse,nh:S.nh,ranks:S.ranks,slots:S.slots}:{},n=r==='win'?0:S.flags[k];restore(S,before);Object.assign(S,won);S.flags[k]=n;healAll();save();return r;}
