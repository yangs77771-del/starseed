'use strict';
// ───── 3장 앞부분(0~60%)과 끝(90~100%) ───── 안개 나루, 늘맑음 마을, 없던 일 사진관, 거울 호수
Object.assign(SPEAK,{방글이:()=>'grinb',찰칵이:()=>'cam',장마:()=>'rainy',사공:()=>'va','마을 아주머니':()=>'vb','마을 아이':()=>'vc','마을 할머니':()=>'vd','루미 아빠':()=>'dad'});
Object.assign(PITCH,{방글이:1.35,찰칵이:1.55,장마:.5,사공:.8,'마을 아주머니':1.2,'마을 아이':1.6,'마을 할머니':.9});
Object.assign(WARPS,{ferry:['안개 나루',21,11],sunny:['늘맑음 마을',23,13],studio:['없던 일 사진관',12,16],lake:['거울 호수',13,14]});
const inSoak=()=>!!G.S.flags.rainy; // 비가 온 뒤인가
// ── 하늘에 덮는 것들 ── worldDraw가 맨 위에 그린다
const shade=c=>{g.fillStyle=c;g.fillRect(0,0,640,480);};
function skyFog(cx,cy,k=.3){for(let i=0;i<9;i++){const x=((i*173+G.t*(.25+i%3*.12)-cx*.6)%900+900)%900-130,y=40+(i*97)%420;glow(x,y,150+i%3*40,'205,220,240',k*(.7+.3*Math.sin(G.t/60+i)));}g.fillStyle=`rgba(196,212,232,${k*.42})`;g.fillRect(0,0,640,480);}
function skyRain(cx,cy,n=90,a=.45){g.fillStyle=`rgba(190,220,255,${a})`;for(let i=0;i<n;i++){const v=9+i%5,x=((i*97-cx*.9+G.t*1.2)%680+680)%680-20,y=((G.t*v+i*61-cy*.9)%520+520)%520-20;g.fillRect(x|0,y|0,2,10+i%3*5);}}
const HUES=['255,90,100','255,160,70','255,226,90','110,220,120','90,180,255','130,120,255','200,120,255'];
function skyBow(x,y,r,a=.5){g.save();g.lineWidth=9;HUES.forEach((c,i)=>{g.strokeStyle=`rgba(${c},${a})`;g.beginPath();g.arc(x,y,r-i*9,Math.PI,Math.PI*2);g.stroke();});g.restore();}
Object.assign(MAPS,{
 ferry(){const m=newMap(36,20),F=G.S.flags;m.name='안개 나루';m.bgm='ferry';m.floor=[11,5];m.pathShift=11;m.pathShiftY=-7;m.sky=inSoak()?()=>shade('rgba(70,96,160,.2)'):(x,y)=>{shade('rgba(70,96,160,.42)');skyFog(x,y,.4);};
  const rs=[[7,9,29,2]],cl=[[8,4,11,12],[20,3,12,14]];rs.forEach(q=>paint(m,'path',...q));paint(m,'water',0,0,7,20);put(m,'boat',5,9);
  put(m,'saveStatue',20,9);put(m,'crateB',9,7);put(m,'fishTub',10,7);put(m,'sack',8,12);put(m,'signLong',30,12);put(m,'lampR',8,8);put(m,'lampR',8,11);
  wild(m,211,rs,cl,['pine','round','rock'],['bush','fern'],['grass','pebbleD','flower3']);
  m.foes=[[['fog'],27,6],[['fog','fog'],24,14],[['fog'],14,13],[['fog','fog'],14,6]];
  m.chests=[{id:'f1',x:30,y:5,item:'dango',n:3},{id:'f2',x:21,y:15,item:'tonic',n:3},{id:'f3',x:17,y:4,gold:350}];
  m.npcs=[{img:'va',x:10,y:8,run:boatTalk}];
  m.spots=[{x:20,y:10,w:2,h:1,run:saveTalk},{x:5,y:9,w:2,h:1,run:boatTalk},{x:30,y:12,w:3,h:1,run:()=>say('','안개 나루. "별등이 보이면 배를 띄우고,\n안 보이면 기다린다. - 나루지기"\n나루지기의 이름은 오래전에 긁혀 나갔다.')}];
  if(!F.ch3)m.boss={id:'grinb',x:1,y:1,hide:1,zone:[28,8,3,4],run:ferryScene};
  m.exits=[{x:35,y:9,w:1,h:2,to:'moon',tx:2,ty:10,dir:3}];return m;},
 sunny(){const m=newMap(40,28),F=G.S.flags,wet=inSoak();m.name='늘맑음 마을';m.bgm=wet?'rainbow':'cheer';m.floor=[0,12];if(wet)m.sky=(x,y)=>{skyRain(x,y,46,.34);if(y<260)skyBow(320,330-y*.5,300,.3);};else m.sky=()=>{g.fillStyle='rgba(255,236,140,.12)';g.fillRect(0,0,640,480);const q=g.createRadialGradient(600,-20,20,600,-20,420);q.addColorStop(0,'rgba(255,250,200,.55)');q.addColorStop(1,'rgba(255,240,150,0)');g.fillStyle=q;g.fillRect(0,0,640,480);};
  const rs=[[18,0,3,24],[7,10,26,2]],cl=[[6,5,30,10],[7,18,26,5]];rs.forEach(q=>paint(m,'path',...q));paint(m,'water',0,24,40,4);put(m,'boat',18,24);
  put(m,'home',8,5);put(m,'bakery',14,5);put(m,'store',23,5);put(m,'tan',29,5);put(m,'saveStatue',23,12);put(m,'anvil',13,13);put(m,'berryTub',26,8);put(m,'cart',30,12);put(m,'flagY',17,12);put(m,'flagR',21,12);put(m,'flagG',17,3);put(m,'flagP',21,3);
  wild(m,223,rs,cl,['oakTree','round','round'],['bush','fern'],['flower','flower2','flower3','flower','grass']);
  m.foes=[[['grin'],11,20],[['haha'],27,20],[['grin','haha'],30,19]];if(F.grinb)m.foes.push([['haha','haha'],9,13]);
  m.chests=[{id:'n1',x:8,y:21,item:'rainsoup',n:2},{id:'n2',x:31,y:21,gold:500},{id:'n3',x:34,y:13,item:'sunbun',n:3},{id:'n4',x:7,y:13,item:'ward',n:3}];
  const N=(img,x,y,run)=>m.npcs.push({img,x,y,run});
  if(F.grinb){N('shop',24,9,()=>shopTalk(3));N('smith',12,12,()=>smithTalk(3));N('vc',16,13,kidB);N('vd',10,9,granB);N('vb',15,9,auntB);if(F.grinb==='friend')m.npcs.push({sheet:'grinb',x:27,y:14,big:true,run:grinbChat});}
  m.spots=[{x:23,y:13,w:2,h:1,run:saveTalk},{x:18,y:24,w:2,h:1,run:()=>boatTalk(1)},{x:30,y:7,w:2,h:1,run:studioDoor},{x:23,y:7,w:3,h:1,run:()=>F.grinb&&shopTalk(3)},{x:13,y:13,w:1,h:1,run:()=>F.grinb&&smithTalk(3)},{x:8,y:7,w:4,h:1,run:()=>say('',wet?'안에서 코 고는 소리가 난다. 실컷 울고 자는 모양이다.':'창문마다 웃는 얼굴이 그려져 있다.\n안에서 접시 깨지는 소리. 그리고 웃음소리.')}];
  if(!F.grinb){m.boss={id:'grinb',x:19,y:16,zone:[15,17,9,2],run:grinbScene};m.door={x:18,y:16,w:3,h:1,hide:1,run:grinbScene};}
  else if(!F.cam)m.door={x:18,y:2,w:3,h:1,hide:1,run:()=>say('','북쪽은 거울 호수. 길 앞에 줄이 쳐져 있다.\n"사진을 찍고 온 손님만 들어갈 수 있어요! 하하!"')};
  m.exits=[{x:18,y:0,w:3,h:1,to:'lake',tx:13,ty:15,dir:1}];return m;},
 studio(){const m=newMap(26,20),F=G.S.flags;m.name='없던 일 사진관';m.bgm='photo';m.floor=[11,19];m.pathShift=11;m.pathShiftY=7;m.dark=true;m.mul='#a99ac4';m.tint='rgba(60,20,60,.14)';
  const rs=[[12,4,2,16],[4,11,18,2]],cl=[[3,7,8,8],[15,7,8,8],[6,2,14,6]];rs.forEach(q=>paint(m,'path',...q));
  put(m,'saveStatue',15,16);m.sky=(cx,cy)=>drawFrames(cx,cy);put(m,'crateC',8,4);
  wild(m,227,[...rs,[14,15,4,3]],cl,['shelfA','shelfB','shelfC'],['potA','chestA','crateB'],['pebbleD']);
  m.foes=[[['flashb'],6,12],[['film'],19,12],[['flashb','film'],17,8]];if(F.cam)m.foes.push([['film','film'],8,9]);
  m.chests=[{id:'c1',x:4,y:14,item:'sunbun',n:3},{id:'c2',x:21,y:14,item:'tonic',n:3},{id:'c3',x:22,y:8,gold:600}];
  m.spots=[{x:15,y:17,w:2,h:1,run:saveTalk},{x:16,y:1,w:2,h:2,run:wallPhoto},{x:8,y:4,w:1,h:1,run:photoTable}];paint(m,'block',16,2,2,1);
  scrap(m,'ph1',5,8);scrap(m,'ph2',20,9);scrap(m,'ph3',10,14);
  if(F.photo&&!F.cam)m.boss={id:'cam',x:13,y:4,zone:[7,5,12,2],run:camScene};else if(F.cam==='friend')m.npcs=[{sheet:'cam',x:13,y:3,big:true,run:camChat}];
  m.exits=[{x:12,y:19,w:2,h:1,to:'sunny',tx:30,ty:9,dir:0}];return m;},
 lake(){const m=newMap(28,18),F=G.S.flags,after=F.soloend,wet=inSoak();m.name='거울 호수';m.bgm=wet?'rainbow':after?'rainy':'ferry';m.floor=wet?[0,12]:[11,5];if(!wet){m.pathShift=11;m.pathShiftY=-7;}
  m.sky=wet?(x,y)=>{skyRain(x,y,34,.3);skyBow(320-x*.2,300-y*.4,280,.5);}:after?(x,y)=>{shade('rgba(16,28,76,.5)');skyRain(x,y,120,.5);}:()=>shade('rgba(60,110,190,.2)');
  paint(m,'path',12,9,4,9);paint(m,'path',4,8,20,2);paint(m,'water',3,1,22,6);
  decorate(m,229,(x,y)=>(x>2&&x<25&&y>0&&y<13)||(x>=11&&x<=16&&y>=9),['pinkRound','round'],['bush','fern'],['flower3','pebbleD','flower2']);
  m.spots=[{x:3,y:6,w:22,h:1,run:lakeLook}];
  if(!after)m.boss={id:'grinb',x:1,y:1,hide:1,zone:[4,8,20,3],run:lakeScene};
  else if(!F.rainy)m.boss={id:'rainy',x:14,y:7,hide:1,zone:[4,8,20,4],run:rainScene};
  else if(F.rainy==='friend')m.npcs=[{sheet:'rainy',x:20,y:8,big:true,run:rainyChat}];
  m.exits=[{x:12,y:17,w:4,h:1,to:'sunny',tx:19,ty:2,dir:0}];return m;},
});
// ───── 1. 도장이 가리키는 곳 ─────
async function ferryScene(){const F=G.S.flags;if(!F.ch3){for(const k of SOLO)delete F[k];}F.ch3=1;delete M.boss;P.dir=2;
 await say('도리','장부 서명 옆에 도장이 하나 더 있어. "늘맑음 마을".');await say('도리','뭉치 아저씨가 그러는데, 거긴 배로만 갈 수 있대.\n비가 한 번도 안 온 마을이라던데?');await say('루미','좋겠다! 빨래 엄청 잘 마르겠다! 하하!');
 await wait(20);await say('','루미가 배를 보더니 걸음을 멈췄다.');await wait(40);await say('도리','루미, 배 무서워해?');await say('루미','아니? 하하!');await wait(40);await say('루미','...왜 발이 안 움직이지?');await wait(20);await say('하루','손.');await say('루미','응?');await say('하루','잡아. 배 탈 때까지만.');await say('루미','......응.');
 await say('','안개 속에서 댕, 댕, 종소리가 들린다.\n물가의 사공에게 말을 걸어 보자.');save();}
async function boatTalk(back){const F=G.S.flags;if(back===1){const c=await choose([{label:'그만두기'},{label:'배를 타고 나루로'}],{x:190,y:190,w:300});if(c!==1)return;sfx('whoosh',.7);await fadeTo(1);enterMap('ferry',8,9,3);await fadeTo(0);return;}
 if(!F.ch3)return say('사공','안개가 걷히면 오게나.');
 if(!F.boated){await say('사공','늘맑음 마을? 허, 요즘 거기 가는 손님은 드문데.');await say('사공','나루지기가 있을 땐 안개 낀 날에도 배가 떴지.\n그 사람, 별등 하나만 보고도 길을 찾았어.');await say('루미','우와, 멋있다! 그 사람 지금은 어디 있어요?');await wait(30);await say('사공','......자네, 달무리 마을 애지?');await say('사공','아니다. 늙은이가 말이 많았구먼. 노는 자네들이 저어야 하네.\n난 허리가 안 좋거든.');}
 const c=await choose([{label:'아직'},{label:'배를 탄다',desc:F.boated?'한 번 건너 본 길이라 금방 간다.':'위아래로 노를 저어 바위를 피하자. 별빛을 주우면 골드가 된다.'},...(F.boated?[{label:'노 젓기 다시 하기',desc:'별빛을 얼마나 모을 수 있을까?'}]:[])],{x:180,y:180,w:310});if(c<1)return;
 await fadeTo(1);if(!F.boated||c===2){const r=await boatGame(!F.boated);const gd=F.boated?Math.max(0,r.got-(F.boatBest||0))*20:r.got*20;G.S.gold+=gd;F.boatBest=Math.max(F.boatBest||0,r.got);await fadeTo(1);if(!F.boated){F.boated=1;enterMap('sunny',19,21,1);}else enterMap('sunny',19,21,1);await fadeTo(0);
  await say('',`별빛 ${r.got}개를 주웠다! ${gd?`골드 ${gd}.`:'골드는 기록을 깨야 나온다.'}\n바위에 ${r.bump}번 부딪혔다.`+(r.bump?'':' 완벽한 항해!'));if(!F.sunArr){F.sunArr=1;await say('도리',r.bump>4?'우웩... 땅이다. 땅아 사랑해.':'하루, 사공 해도 되겠다!');await say('루미','봐! 진짜 맑다! 구름이 하나도 없어!');await say('하루','...손, 이제 놔도 돼.');await say('루미','앗.');}save();}
 else{sfx('whoosh',.7);enterMap('sunny',19,21,1);await fadeTo(0);}}
// 노 젓기: 배는 오른쪽에 있고 바위와 별빛이 왼쪽에서 온다
function boatGame(first){const CAP=first?[[40,'도리','왼쪽에서 바위 온다! 위아래로 저어!'],[330,'루미','저기 반짝이는 거, 별빛이다! 줍자!'],[640,'루미','...이 물 냄새. 나 여기 와 본 적 있나?'],[900,'도리','루미가 배 처음 탄다며?'],[1120,'루미','하하! 그치? 처음이지?'],[1340,'하루','보인다. 저기.']]:[];
 bgm('ferry');G.fade=1;fadeTo(0,20);const rk=[],st=[];const R=layer({noTap:1,t:0,y:240,got:0,bump:0,inv:0,update(){const t=++this.t;const v=(held.no?2:3.6);if(held.up)this.y-=v;if(held.down)this.y+=v;this.y=clamp(this.y,96,400);if(this.inv)this.inv--;
   const fast=1+t/2600;if(t<1500){if(t%46===0)rk.push({x:-40,y:t%138===0?this.y:rand(100,400),v:3.1*fast,r:rand(17,26)});if(t%58===20){const y=rand(110,390);for(let i=0;i<3;i++)st.push({x:-30-i*34,y:y+Math.sin(i)*14,v:2.6*fast});}}
   for(const q of rk){q.x+=q.v;if(!this.inv&&Math.abs(q.x-470)<q.r+30&&Math.abs(q.y-this.y)<q.r+11){this.inv=70;this.bump++;G.shake=9;sfx('impact',1.2);this.got=Math.max(0,this.got-2);}}
   for(const q of st){q.x+=q.v;if(!q.on&&Math.abs(q.x-470)<44&&Math.abs(q.y-this.y)<26){q.on=1;this.got++;sfx('coin',1+this.got*.01);}}
   if(t>1680)this.close({got:this.got,bump:this.bump});},
  draw(){const t=this.t;const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#5d7899');q.addColorStop(1,'#26405f');g.fillStyle=q;g.fillRect(0,0,640,480);for(let i=0;i<60;i++){const x=(i*113+t*(2.2+i%3*.4))%700-40,y=70+(i*47)%390;g.fillStyle='rgba(200,225,245,.22)';g.fillRect(x|0,y,26+i%4*8,3);}
   for(const p of st)if(!p.on){glow(p.x,p.y,20,'255,226,120',.6);star(p.x,p.y,8,'#fff3c0');}
   for(const p of rk){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(p.x,p.y+p.r*.7,p.r*1.2,p.r*.5,0,0,7);g.fill();g.fillStyle='#4a4a5c';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();g.fillStyle='#6e6e84';g.beginPath();g.arc(p.x-p.r*.25,p.y-p.r*.3,p.r*.55,0,7);g.fill();g.fillStyle='rgba(230,240,255,.6)';g.fillRect(p.x-p.r,p.y+p.r*.6,p.r*2,3);}
   const y=this.y+Math.sin(t/14)*3,X=470;if(!(this.inv%10>5)){g.fillStyle='rgba(230,240,255,.4)';g.beginPath();g.ellipse(X+34,y+20,60,9,0,0,7);g.fill();['dori','lumi',imgOf('hero')].forEach((n,i)=>actor(n,2,0,X-34+(2-i)*24-8,y-34,2.4));const b=OBJ.boat;g.drawImage(IMG.boat,b[1]*16,b[2]*16,b[3]*16,b[4]*16,X-56,y-14,112,42);}
   skyFog(t*-1.5,0,.3);const pr=clamp(t/1650,0,1);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(170,18,300,10);g.fillStyle='#ffe27a';g.fillRect(170+300*(1-pr),18,300*pr,10);text(`별빛 ${this.got}`,20,14,{color:'#ffe27a'});text('늘맑음 마을',160,34,{small:1,color:'#cfe0f5'});
   const c=CAP.filter(c=>t>=c[0]&&t<c[0]+190).pop();if(c){box(60,404,520,64);g.drawImage(IMG[SPEAK[c[1]]()+'_face'],70,411,50,50);text(c[2],134,426,{small:1});}else if(t<200)text('위아래로 피하자!',320,440,{small:1,align:'center'});if(t>1600){g.fillStyle=`rgba(255,250,220,${(t-1600)/80})`;g.fillRect(0,0,640,480);}}});return R;}
// ───── 2. 웃어야 들어가는 마을 ─────
async function grinbScene(){const F=G.S.flags;P.dir=1;if(!F.grinSeen){F.grinSeen=1;await say('방글이','어서 와! 여기는 늘맑음 마을! 천 년째 맑음!');await say('방글이','들어가려면 웃어야 해! 자, 하나, 둘, 셋!');
  const c=await choose([{label:'활짝 웃는다'},{label:'그냥 서 있는다'},{label:'제일 못생긴 표정을 짓는다'}],{x:140,y:200,w:360,cancel:false});
  await say('방글이',['땡! 눈이 안 웃잖아! 문지기 눈은 못 속여!','땡! 땡땡땡! 하나도 안 웃잖아!','풉. ...아, 아니! 땡! 방금 건 웃은 게 아니라 재채기야!'][c]);await say('방글이','어? 근데 그 파란 애는 통과! 완벽해!\n어떻게 그렇게 잘 웃어?');await say('루미','하하! 그래요? 저 원래 잘 웃어요!');await say('하루','......');await say('도리','(하루. 루미 손, 아까부터 떨려.)');await say('하루','다 같이 갈 거야. 비켜.');await say('방글이','안 웃는 손님은... 웃을 때까지 못 보내지!');}
 healAll();sfx('heal');if(await startBattle(['grinb'])!=='win')return;F.grinb=who();
 if(F.grinb==='friend'){await say('방글이','...푸하. 숨 쉬기 편하다. 가면 안에 땀이 이만큼 있었어.');await say('방글이','얼굴? 아직은 비밀. 나도 천 년 만이라 쑥스럽거든.\n들어가. 안 웃어도 돼. 내가 못 본 걸로 할게.');}
 else{await say('','가면이 반으로 갈라졌다.\n방글이가 두 손으로 얼굴을 가린다.');await say('방글이','보지 마. 보지 마... 나 지금 어떤 얼굴이야?');await say('하루','...그냥 얼굴.');await say('방글이','......그런 것도 있었지.');}
 await fadeTo(1);enterMap('sunny',19,14,1);M.title=0;M.foes=M.foes.filter(f=>f.hy>15*TS);await fadeTo(0);save();await say('도리','이상해. 저기 아저씨 방금 넘어졌는데 웃어.\n저 아줌마는 접시 깨고 웃고.');await say('','마을 사람들에게 말을 걸어 보자.');}
async function grinbChat(){await say('방글이',pick(inSoak()?['비 맞는 문지기, 멋있지? 감기 걸렸어.','오늘은 "안 웃는 손님 환영" 팻말을 걸었어.']:['웃는 얼굴은 문에 걸어 뒀어. 필요할 때만 쓰려고.','사진관? 동쪽 끝 갈색 집이야. ...거기 서랍은 열지 마.','옛날에도 파란 옷 여자애가 왔었어. 엄청 울면서.']));}
async function kidB(){const F=G.S.flags;if(inSoak())return say('마을 아이',pick(['콩이, 강아지 이름이야. 귀가 이만했어. ...으앙.\n......말하니까 좀 낫다.','비 맛 알아? 아무 맛도 안 나! 근데 맛있어!']));
 await say('마을 아이','어제 강아지가 멀리 갔어! 하하!');if(F.kidB)return;await say('하루','...안 슬퍼?');await say('마을 아이','슬픈 게 뭐야? 하하!');await say('마을 아이','눈이 축축해지면 북쪽 호수에 가. 물에 비친 얼굴이\n대신 가져가 줘! 그럼 하나도 안 아파!');await say('마을 아이','...근데 강아지 이름이 뭐였더라? 하하!');F.kidB=1;save();}
async function granB(){const F=G.S.flags;if(inSoak())return say('마을 할머니',pick(['그날 안개 속에서 나를 건네준 사공이 있었단다.\n노래를 참 못 불렀지. ...네 아비였구나.','울고 나니 배가 고프네. 수프 먹고 가련?']));
 if(F.granB)return say('마을 할머니','사진관에 네 사진이 아직 걸려 있을 게다. 참 예쁘게 웃었지.');await say('마을 할머니','어머, 루미 아니니? 많이 컸네!\n그때는 그렇게 울더니!');await wait(30);await say('루미','...저, 여기 처음인데요?');await say('마을 할머니','에이, 무슨. 엄마 손 잡고 왔잖니. 사흘을 울었지.\n호수를 보고 나서야 방긋방긋 웃더구나!');await say('루미','하하... 할머니, 다른 애랑 헷갈리셨나 봐요.');await say('마을 할머니','사진관에 가 보렴. 사진이 있을 게다. 하하!');await say('도리','...루미?');await say('루미','가 보자! 진짜 다른 애인지 확인하면 되지!');F.granB=1;save();}
async function auntB(){await say('마을 아주머니',inSoak()?pick(['오늘 구운 빵은 다 짜. 눈물이 들어갔거든.\n...그래도 다 팔렸어. 이상하지?','창문 닫지 마. 비 냄새 좋다.']):pick(['접시를 열두 장 깼어! 하하! 손도 베였네! 하하!','우리 집 양반이 안 돌아온 지 삼 년째야! 하하하!\n...어라, 왜 두 사람 밥을 차렸지?','쨍쨍이 촌장님? 물 아래로 산책 가셨어! 누가 울 것 같대!']));}
// ───── 3. 없던 일 사진관 ─────
async function studioDoor(){const F=G.S.flags;if(!F.grinb)return;if(!F.granB&&!F.photo)return say('','"없던 일 사진관."\n문에 활짝 웃는 사진이 잔뜩 붙어 있다.\n(먼저 마을 사람들과 이야기해 보자.)');sfx('ok');await fadeTo(1);enterMap('studio',12,17,1,1);await fadeTo(0);if(!F.stuSeen){F.stuSeen=1;await say('도리','으... 다 웃고 있어. 눈이 따라오는 것 같아.');await say('하루','루미 사진, 찾아보자.');save();}}
const SCRAP={ph1:['아저씨 사진 조각','바닥에 찢어진 사진이 있다. 어떤 아저씨가 빈 지게를 안고 운다.\n뒷면: "없던 일."'],ph2:['아이 사진 조각','선반 뒤에 찢어진 사진. 아이가 강아지 목줄을 쥐고 운다.\n뒷면: "없던 일." ...목줄에 "콩이"라고 적혀 있다.'],ph3:['젖은 사진 조각','물에 젖었다가 마른 조각이다.\n작은 손이, 불 꺼진 등을 꼭 쥐고 있다.']};
const scraps=()=>Object.keys(SCRAP).filter(k=>G.S.flags['p_'+k]).length;
function scrap(m,k,x,y){(m.parts=m.parts||[]).push({k,x,y});m.spots.push({x,y,w:1,h:1,run:()=>scrapTalk(k)});}
async function scrapTalk(k){const F=G.S.flags;if(F['p_'+k])return;F['p_'+k]=1;sfx('secret');await say('',SCRAP[k][1]);await say('',`사진 조각을 주웠다. (${scraps()}/3)`);if(k==='ph3')await say('루미','이 등... 달무리 마을 별등이랑 똑같이 생겼다.');if(scraps()===3)await say('도리','저 위쪽 작업대에서 맞춰 볼 수 있겠다!');save();}
async function wallPhoto(){const F=G.S.flags;if(!F.wallSeen){F.wallSeen=1;await showPhoto(1);await say('','어린 루미다. 나루에서, 켜진 등을 들고 활짝 웃고 있다.');await say('루미','...진짜 나네.');await say('루미','왜 기억이 안 나지? 하하...');await say('하루','뒤에 있는 배. 비어 있어.');save();return;}
 return say('',F.photo?'어린 루미가 활짝 웃는 사진. 이제는 웃는 것처럼 보이지 않는다.':'어린 루미가 활짝 웃고 있다. 빈 배 앞에서.');}
async function photoTable(){const F=G.S.flags;if(F.photo){await showPhoto(0);return say('','다 맞춘 사진이다. 어린 루미가 꺼진 등을 안고 울고 있다.');}
 if(scraps()<3)return say('',`사진을 붙이는 작업대다. 찢어진 사진 조각이 더 있어야 한다. (${scraps()}/3)`);
 if(!await photoPuzzle())return;F.photo=1;sfx('secret');G.flash=.8;await showPhoto(0);await say('','같은 날. 같은 나루. 같은 자리.\n어린 루미가, 꺼진 등을 안고 울고 있다.');await wait(40);await say('루미','......');await say('루미','나, 왜 울고 있어?');await say('도리','루미...');save();sfx('impact',1.4);G.shake=10;await say('???','보면 안 돼애애애!! 그건 없던 일이야!!');M.boss={id:'cam',x:13,y:4,zone:[7,5,12,2],run:camScene};P.x=12.5*TS;P.y=6*TS;P.dir=1;P.trail=P.trail.map(()=>[P.x,P.y,1]);await wait(30);await camScene();}
async function camScene(){const F=G.S.flags;P.dir=1;if(!F.camSeen){F.camSeen=1;await say('찰칵이','난 찰칵이! 웃는 순간만 남겨 주는 사진기야!');await say('찰칵이','안 웃은 사진은 찢어. 그럼 그 일은 없던 일이 돼!\n좋지? 좋잖아! 다들 고맙다고 했어!');await say('하루','루미 사진, 왜 찢었어.');await say('찰칵이','그 애가 제일 많이 울었거든. 사흘 내내 셔터를 못 눌렀어.\n손님이 우는데 난 "김치!"밖에 할 줄 모른단 말이야!');await say('찰칵이','자, 다시 찍자! 이번엔 웃어! 하나, 둘...!');}
 healAll();sfx('heal');if(await startBattle(['cam'])!=='win')return;F.cam=who();delete M.boss;
 if(F.cam==='friend'){M.npcs.push({sheet:'cam',x:13,y:3,big:true,run:camChat});paint(M,'block',12,3,2,1);if(!freeAt(P.x,P.y)){P.x=12.5*TS;P.y=6*TS;}await say('찰칵이','...이 사진, 가져가. 원래 네 거야.');await say('찰칵이','사실 난 이 사진이 제일 좋았어.\n네가 뭘 그렇게 아꼈는지, 이것만 보면 다 보이거든.');}
 else{await say('찰칵이','렌즈가... 금 갔네. 이제 다 흔들려 보여.');await say('찰칵이','근데 이상하다. 흔들리니까... 다들 움직이는 것 같아.\n살아 있는 것 같아.');}
 await say('찰칵이','아, 잠깐! 기념사진! 셋이 붙어! 안 웃어도 돼! 찰칵!');await say('찰칵이','...어라. 세 명 찍었는데 두 명만 나왔네.\n가운데가 비었어. 렌즈 탓이야. 미안!');await say('도리','에이, 하루만 빠졌네. 기념으로 내가 가질래!');await say('찰칵이','그 애는 호수에 있어. 북쪽 호수. 물속의 그 애가\n네 거, 전부 갖고 있어.');await wait(30);await say('루미','......');await wait(30);sfx('whoosh');await say('','루미가 말없이 사진을 접어 주머니에 넣었다.\n그리고 북쪽을 봤다.');await say('루미','하루. 나 호수에 가 볼래. ...지금.');save();}
async function camChat(){await say('찰칵이',pick(['오늘 전시 제목은 "흔들린 사람들"이야!','눈 감은 사진만 모아 봤어. 다들 자는 것 같고 좋더라.','하나, 둘... 아냐, 안 셀래. 그냥 있어. 찰칵.']));}
// 사진: 같은 나루, 같은 자리. smile이면 벽에 걸린 웃는 사진
function photoArt(x,y,smile){g.save();g.beginPath();g.rect(x,y,300,200);g.clip();g.translate(x,y);const q=g.createLinearGradient(0,0,0,200);if(smile){q.addColorStop(0,'#ffd9a0');q.addColorStop(1,'#f7b58a');}else{q.addColorStop(0,'#1b2340');q.addColorStop(1,'#33476e');}g.fillStyle=q;g.fillRect(0,0,300,200);
 g.fillStyle=smile?'#7fb7c9':'#1f3355';g.fillRect(0,96,300,60);g.fillStyle=smile?'#cdeaf2':'#4a6a9a';for(let i=0;i<14;i++)g.fillRect((i*67)%290,102+(i*13)%48,22,2);if(!smile){for(let i=0;i<26;i++){g.fillStyle='rgba(200,215,240,.13)';g.beginPath();g.arc((i*71)%310,(i*37)%150,26,0,7);g.fill();}}else{g.fillStyle='#fff3c8';g.beginPath();g.arc(246,40,22,0,7);g.fill();}
 g.fillStyle=smile?'#a8744c':'#4a3a44';g.fillRect(0,146,300,54);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<8;i++)g.fillRect(i*40,146,2,54);const b=OBJ.boat;g.drawImage(IMG.boat,b[1]*16,b[2]*16,b[3]*16,b[4]*16,30,104,84,38);
 const X=150,Y=76;actor('lumi',0,0,X,Y,5);if(smile){g.fillStyle='#8a2c3a';g.fillRect(X+33,Y+50,14,6);g.fillStyle='#fff';g.fillRect(X+34,Y+50,12,2);}else{g.fillStyle='#7fd0ff';for(const k of[24,50])g.fillRect(X+k,Y+42,5,16);g.fillRect(X+22,Y+58,5,6);g.fillRect(X+54,Y+60,5,6);}
 if(smile)glow(236,132,44,'255,226,120',.8);g.fillStyle='#3b3550';g.fillRect(224,116,24,5);g.fillRect(224,144,24,5);g.fillStyle=smile?'#ffe27a':'#59607c';g.fillRect(227,121,18,23);g.fillStyle=smile?'#fff8d8':'#6d7593';g.fillRect(233,126,6,12);g.restore();}
const photoFrame=(x,y)=>{g.fillStyle='#f6efdc';g.fillRect(x-14,y-14,328,250);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x-14,y+232,328,4);};
const showPhoto=smile=>layer({t:0,update(){if(++this.t>30&&hit.ok)this.close();},draw(){g.fillStyle='rgba(4,3,12,.82)';g.fillRect(0,0,640,480);g.save();g.translate(320,200);g.rotate(-.03);const k=Math.min(1,this.t/14);g.scale(k,k);g.translate(-320,-200);photoFrame(170,90);photoArt(170,90,smile);g.restore();if(this.t>30)text('확인',320,420,{small:1,align:'center',color:'#b9b5d8'});}});
// 조각 여섯 개의 자리를 바꿔서 맞춘다
function photoPuzzle(){let o=[4,2,0,5,1,3];return layer({t:0,i:0,p:-1,done:0,tapAt(a,b){const x=Math.floor((a-170)/100),y=Math.floor((b-90)/100);if(x<0||x>2||y<0||y>1)return;this.i=y*3+x;hit.ok=true;},update(){this.t++;if(this.done){if(++this.done>40)this.close(true);return;}let x=this.i%3,y=this.i/3|0;const w=this.i;if(hit.left)x=(x+2)%3;if(hit.right)x=(x+1)%3;if(hit.up||hit.down)y^=1;this.i=y*3+x;if(w!==this.i)sfx('move');
   if(hit.no){sfx('cancel');if(this.p>=0)this.p=-1;else return this.close(false);}if(hit.ok&&this.t>8){if(this.p<0){this.p=this.i;sfx('ok');}else{[o[this.p],o[this.i]]=[o[this.i],o[this.p]];this.p=-1;sfx('ok',.7);if(o.every((v,k)=>v===k))this.done=1;}}},
  draw(){g.fillStyle='rgba(4,3,12,.88)';g.fillRect(0,0,640,480);text('찢어진 사진 맞추기',320,30,{align:'center',color:'#ffe9b0'});photoFrame(170,90);for(let k=0;k<6;k++){const X=170+k%3*100,Y=90+(k/3|0)*100,s=o[k],up=this.p===k?-5:0;g.save();g.beginPath();g.rect(X,Y+up,100,100);g.clip();photoArt(X-s%3*100,Y+up-(s/3|0)*100,0);g.restore();if(!this.done){g.strokeStyle=this.p===k?'#ffb347':'rgba(246,239,220,.9)';g.lineWidth=this.p===k?4:2;g.strokeRect(X+1,Y+1+up,98,98);}}
   if(!this.done){const X=170+this.i%3*100,Y=90+(this.i/3|0)*100;g.strokeStyle=G.t%30<18?'#ffe27a':'#fff';g.lineWidth=4;g.strokeRect(X+3,Y+3,94,94);text(this.p<0?'확인: 조각 고르기   취소: 그만두기':'바꿀 자리를 고르자',320,370,{small:1,align:'center',color:'#b9b5d8'});}}});}
// 벽에 걸린 사진들
function drawFrames(cx,cy){const F=(x,y,w,h,f)=>{const X=x*TS-cx,Y=y*TS-cy;if(X<-w||X>660||Y<-h||Y>500)return;g.fillStyle='#caa35c';g.fillRect(X-4,Y-4,w+8,h+8);g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();g.translate(X,Y);f();g.restore();};
 F(16.1,1.35,84,56,()=>{g.scale(.28,.28);photoArt(0,0,1);});for(const[x,n]of[[9,'vb'],[10.4,'vd'],[14.6,'vc']])F(x,1.6,38,38,()=>{g.fillStyle='#ffe2b0';g.fillRect(0,0,38,38);g.drawImage(IMG[n+'_face'],0,0,38,38);});}
// ───── 4. 거울 호수 ─────
async function lakeLook(){const F=G.S.flags;if(inSoak())return say('','빗방울이 동그라미를 그린다. 비친 얼굴이 웃다가, 찡그리다가,\n나랑 똑같이 움직인다.');if(F.soloend)return say('','물이 까맣게 부풀어 오른다.');return say('','거울처럼 잔잔한 호수다. 바람이 불어도 물결이 안 친다.');}
async function lakeScene(){const F=G.S.flags;F.lakeSeen=1;bgm(null);P.y=8*TS;P.dir=1;if(P.x<8*TS||P.x>19*TS)P.x=13*TS;P.trail=P.trail.map((_,i)=>[P.x+(i<20?-1:1)*TS*1.3,P.y+TS*.7,1]);await wait(30);await say('도리','우와, 물이 진짜 거울 같아. 나 엄청 잘생겼다!\n...어? 하루는 왜 안 비쳐? 내가 가렸나?');await say('하루','......루미가 안 웃어.');await say('도리','응? 루미 지금 웃고 있는데?');await say('하루','물속에 있는 루미가.');
 await layer({t:0,update(){if(++this.t>150&&hit.ok)this.close();},draw(){const a=clamp(this.t/50,0,1);g.fillStyle=`rgba(6,16,40,${a*.94})`;g.fillRect(0,0,640,480);g.globalAlpha=a;actor('lumi',0,0,256,40,8);g.fillStyle='rgba(190,230,255,.8)';g.fillRect(0,214,640,2);g.save();g.globalAlpha=a*(.55+.35*clamp((this.t-60)/80,0,1));g.translate(0,430);g.scale(1,-1);actor('miru',0,0,256,42+Math.sin(G.t/20)*2,8);g.restore();g.globalAlpha=1;for(let i=0;i<4;i++){g.strokeStyle='rgba(180,220,255,.25)';g.beginPath();g.ellipse(320,236+i*22,90+((this.t*1.3+i*50)%200),7,0,0,7);g.stroke();}if(this.t>150)text('확인',600,440,{small:1,align:'right',color:'#8fb4e8'});}});
 await say('루미','하루, 도리.');await say('루미','나 저 애 알아.');await wait(50);await say('미루','...등불, 또 꺼졌어.');sfx('impact',.5);G.shake=14;await wait(20);await say('하루','루미!!');save();await soloStart();}
// ───── 6. 장마 ─────
async function afterLamp(){const F=G.S.flags;await fadeTo(1,20);enterMap('lake',13,10,1);M.title=0;P.trail=P.trail.map((_,i)=>[P.x+(i<20?-1:1)*TS*1.2,P.y+TS*.4,1]);bgm(null);await wait(20);await fadeTo(0,40);await say('도리','푸하! 살았다! 땅이다! 땅아 사랑해!');await say('루미','하루, 손 빨개. ...유리 계속 두드린 거야?');await say('하루','...조금.');await say('루미','고마워. 다 들렸어.');save();await rainScene();}
async function rainScene(){const F=G.S.flags;P.dir=1;if(!F.rainSeen){F.rainSeen=1;await say('','툭.');await say('도리','어? 뭐가 떨어졌는데.');await say('','투둑. 툭. 투두두둑.\n천 년 만에, 늘맑음 마을에 비가 온다.');sfx('spirit',.5);G.shake=16;await wait(30);M.boss.hide=0;M.boss.x=14;M.boss.y=6;sfx('impact',.5);await wait(50);await say('장마','아파... 배가 아파...');await say('루미','용...?!');await say('장마','다들... 호수에 버렸지. 슬픈 거. 아픈 거. 천 년 동안.\n버려진 건 어디로 갔을 것 같아...?');await say('도리','...네가 다 마셨구나. 혼자서.');await say('장마','비켜... 쏟아지면 다 떠내려가. 난 비니까.\n다들 비는 싫어하니까...!');await say('루미','아니야.');await say('루미','나 방금 실컷 울고 왔거든. 하나도 안 떠내려갔어.\n그러니까 쏟아도 돼. 우리가 옆에 있을게.');await say('도리','우산도 있어! 루미네 아빠 거!');}
 healAll();sfx('heal');if(await startBattle(['rainy'])!=='win')return;F.rainy=who();delete M.boss;bgm('sad');
 if(F.rainy==='friend'){await say('장마','...시원하다. 배가 가벼워. 나 이제... 날 수 있을 것 같아.');sfx('whoosh',.6);G.flash=1.2;await say('','푸른 용이 하늘로 솟아올랐다. 구름을 한 바퀴 감더니,\n아주 부드러운 비를 뿌리기 시작한다.');await say('장마','이제 가끔 올게. 너무 자주 말고, 가끔.\n그러니까... 그때는 조금씩 울어.');}
 else{await say('장마','...다... 쏟았다...');await say('','용의 몸이 빗물처럼 풀어져 내렸다.\n호숫가에 푸른 웅덩이 하나가 남았다.');await say('루미','......혼자 다 마시고, 혼자 갔어.');await say('하루','기억하자. 우리가.');}
 await fadeTo(1,40);enterMap('sunny',19,11,0);M.title=0;M.foes=[];bgm('rainbow');await wait(20);await fadeTo(0,50);await say('','마을 사람들이 하나둘 문을 열고 나왔다.\n아무도 우산을 쓰지 않는다. 우산이 뭔지 모르니까.');await say('마을 아이','콩이.');await say('마을 아이','강아지 이름, 콩이였어. 귀가 이만했어...\n으, 으아아앙!');await say('마을 할머니','그래, 그래. 실컷 울렴. 할미도 좀 울자.');if(F.jjaeng)await say('쨍쨍이',F.jjaeng==='friend'?'...울잖아. 다들 우는데... 왜 예쁘지?':'...비 온다. 진짜로 왔네. ...나쁘지 않네.');if(F.jjaeng)await say('루미','그치? 내일은 네가 진짜로 예쁠 차례야.');await say('','구름 사이로 해가 나왔다.\n비와 햇빛이 만난 자리에, 무지개가 떴다.');await say('도리','도리 배고파. 집에 가자! 집!');await fadeTo(1,40);await ch3Ending();}
async function rainyChat(){await say('장마',pick(['다음 비는 목요일. 빨래는 수요일에 해.','배 안 아파. 매일 조금씩 내리니까.','어제 어떤 아이가 나한테 인사했어. "비야 안녕." ...안녕이래.']));}
// 장마전: 마을 사람이 하나씩 울 때마다 비가 따뜻해진다
const RAIN_CRY=[[3,'호숫가에 마을 아이가 서 있다.\n"콩이야... 콩이야아..." 아이가 울기 시작했다.'],[5,'마을 할머니가 아이 옆에 앉아 같이 운다.\n빗물이 조금 따뜻해졌다.'],[7,'접시를 열두 장 깬 아주머니가, 처음으로 손이 아프다고 말했다.'],[9,'마을 사람들이 모두 나왔다. 아무도 웃지 않는다.\n아무도 혼자 울지 않는다.']];
{const old=turnStart;turnStart=async function(){const f=B.foes[0];if(f.id==='rainy'&&!f.gone){const i=B.cry||0,c=RAIN_CRY[i];if(c&&B.turn>=c[0]){B.cry=i+1;sfx('warm',.8);await note(c[1]);f.e.atk=Math.round(f.e.atk*.93);addMercy(f,4);await wait(24);await note('비가 따뜻해졌다. 장마의 공격이 약해졌다!');}}
  if(worn('quilt')&&B.turn>1){for(const m of alive())if(m.hp<m.st.hp)heal(m,Math.round(m.st.hp*.05));await wait(16);}return old();};}
// ───── 끝 ─────
async function ch3Ending(){const F=G.S.flags;F.ch3end=1;healAll();enterMap('moon',19,12,1);M.title=0;M.tint='rgba(10,10,50,.3)';bgm('sad');await wait(20);await fadeTo(0,50);await say('루미 엄마','왔니? 어머, 다들 흠뻑 젖어서는! 수건, 수건...');await say('루미','엄마.');await wait(40);await say('','루미가 물에 젖은 공책을 내밀었다.');await say('루미 엄마','......이거.');await wait(50);await say('루미','엄마. 나 이제 알아. 아빠 얘기, 해도 돼.');await wait(70);await say('루미 엄마','......응.');await say('루미 엄마','밤새 해 줄게.');await wait(40);
 await fadeTo(1,50);enterMap('moon',14,9,1);M.title=0;M.tint='rgba(10,10,50,.34)';P.trail=P.trail.map((_,i)=>[P.x+(i<20?-1:1)*TS*.9,P.y+TS*.5,1]);bgm('ending');await wait(20);await fadeTo(0,50);await say('','그날 밤, 별등은 셋이 같이 켰다.');sfx('power');G.flash=1;await wait(40);await say('도리','어? 받침돌에 글씨가 늘었어.');await say('','"루미가 제일 먼저 켜는 등.\n졸리면 자도 됨."');await say('루미','......엄마 글씨다.');await wait(40);await say('루미','하암. ...나 오늘은 먼저 잘래.');await say('하루','응. 잘 자.');await wait(30);
 await say('','일지의 마지막 장이 바람에 넘어간다.\n"별들이 하나씩 지쳐 간다. 별씨앗을 심은 사람은 알고 있을까."');await say('도리','하루. 장부에 있던 그 서명... "안 웃는 애"도 물에서 나온 걸까?\n루미한테 미루가 있었던 것처럼.');await say('하루','......');await fadeTo(1,50);save();
 await layer({t:0,update(){if(++this.t>110&&hit.ok)this.close();},draw(){const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#0c1a3c');q.addColorStop(1,'#3a5a8c');g.fillStyle=q;g.fillRect(0,0,640,480);skyBow(320,330,270,Math.min(.5,this.t/160));skyRain(0,0,40,.25);glow(320,110,90,'255,226,120',.4);star(320,110+Math.sin(G.t/25)*5,32,'#ffe27a');text('3장 끝',320,190,{align:'center',size:48,color:'#ffe9b0'});text('비 안 오는 마을',320,250,{align:'center',color:'#d5e6ff'});const M3=F.miru;text(M3?(M3==='friend'?'미루는 이불 속에서 자고 있다.':'물에는 아무도 비치지 않는다.'):'물 아래, 아직 누가 기다리고 있다...',320,306,{align:'center',small:1,color:M3?'#b9c8e8':'#9fc4ff'});text(`3장 보스 친구: ${['grinb','cam','duo','jjaeng','rainy'].filter(k=>F[k]==='friend').length} / 5`,320,340,{align:'center',small:1});if(this.t>110)text('확인 키를 누르면 계속 돌아다닐 수 있어요',320,430,{align:'center',small:1,color:'#a9a6c4'});}});
 await fadeTo(1,20);await paper('"안 울고 싶다."','그날 밤. 늘맑음 마을 별등에서도 같은 글씨가 나왔다.');await interlude(3);enterMap('moon',14,11,0);bgm('moon');await fadeTo(0,30);save();await say('하루','(내일은 누가 말 걸어 주면 좋겠다. 나를 잊지 말아 줘.\n안 울고 싶다.)');await say('하루','(...마을마다, 그 말대로 됐어.)');if(!F.miru)await say('루미','있잖아. 우물 아래에... 그 애, 아직 혼자 있을 것 같아.\n나 혼자 다시 가 볼게. 꼭.');}
function ch3Goal(){const F=G.S.flags;if(F.ch3end)return F.miru?'3장 끝! 4장을 기다리기':`물 아래에서 이상한 웅덩이 찾기 (${shards()}/3)`;if(F.soloend)return'거울 호수의 장마 마주하기';if(F.lakeSeen||F.cam)return'북쪽 거울 호수로 가기';if(F.photo)return'사진관의 찰칵이 마주하기';if(F.stuSeen)return scraps()<3?`찢어진 사진 조각 찾기 (${scraps()}/3)`:'작업대에서 사진 맞추기';if(F.granB)return'동쪽 끝 사진관에 가 보기';if(F.grinb)return'마을 사람들과 이야기하기';if(F.boated)return'늘맑음 마을 문지기 만나기';if(F.ch3)return'나루의 사공에게 말 걸기';return'달무리 마을 서쪽, 안개 나루로 (3장)';}
