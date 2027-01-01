'use strict';
// ───── 3장 히든 보스 미루 (본편) ───── 웅덩이 세 곳의 거울 조각 → 호수 바닥 → 루미 혼자 싸운다
Object.assign(ENEMIES.miru,{help:1,re:[1,1],exp:1800,gold:0});
Object.assign(WARPS,{deep:['호수 바닥',18,9,1]});
const SHARD=['sh1','sh2','sh3'],shards=()=>SHARD.filter(k=>G.S.flags[k]).length;
// 물웅덩이. k가 있으면 비친 모습이 진짜와 다르다
function pool(m,x,y,k,odd){paint(m,'block',x,y,2,1);(m.pools=m.pools||[]).push([x,y]);m.spots.push({x,y,w:2,h:1,run:()=>poolTalk(k,odd)});}
function drawPool(x,y){g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(x+48,y+26,46,21,0,0,7);g.fill();g.fillStyle='#4f8fd0';g.beginPath();g.ellipse(x+48,y+26,43,18,0,0,7);g.fill();g.fillStyle='#8fc4f0';g.beginPath();g.ellipse(x+40,y+21,24,7,0,0,7);g.fill();const r=((G.t*.5+x)%40+40)%40;g.strokeStyle=`rgba(230,245,255,${.7-r/60})`;g.lineWidth=2;g.beginPath();g.ellipse(x+54,y+28,r*.7,r*.28,0,0,7);g.stroke();}
const SAME=['물웅덩이에 루미가 비친다.\n손을 흔들자 똑같이 손을 흔든다.','물웅덩이에 루미가 비친다.\n고개를 갸웃하자 똑같이 갸웃한다.','물웅덩이에 루미가 비친다. 혀를 내밀었더니\n똑같이 내밀었다. 조금 창피하다.'];
const ODD={sh1:'물웅덩이에 루미가 비친다. 손을 흔들었다.\n...비친 루미는 가만히 있다. 등을 꼭 안고.',sh2:'물웅덩이에 루미가 비친다. 하하, 하고 웃어 봤다.\n...비친 루미는 웃지 않는다.',sh3:'물웅덩이에 루미가 비친다.\n...비친 루미가 더 작다. 여섯 살쯤 되어 보인다.'};
async function poolTalk(k){const F=G.S.flags;if(!k)return say('',pick(SAME));if(F[k])return say('','웅덩이에 아무도 비치지 않는다.');await say('',ODD[k]);const c=await choose([{label:'그냥 간다'},{label:'손을 넣어 본다'}],{x:190,y:190,w:300});if(c!==1)return;sfx('spirit',1.3);G.flash=.5;F[k]=1;await say('',`차가운 손끝에 무언가 닿았다.\n"거울 조각"을 건졌다! (${shards()}/3)`);if(shards()===1)await say('루미','비친 내가... 나랑 다르게 움직였어. 이런 웅덩이가 더 있을까?');if(shards()===3)await say('루미','세 조각을 맞대니까 화살표처럼 빛나.\n물 아래 마을, 서쪽 끝을 가리키고 있어.');save();}
{const add=(id,f)=>{const old=MAPS[id];MAPS[id]=()=>f(old,G.S.flags);};
 // 웅덩이를 먼저 놓아야 해서 newMap 직후에 끼워 넣는다
 const nm=newMap;let hook=null;newMap=function(w,h){const m=nm(w,h);if(hook){const f=hook;hook=null;m.spots=[];f(m);}return m;};
 const POOLS={under:m=>{pool(m,7,15);pool(m,23,15);pool(m,38,14,'sh1');},coast:m=>{pool(m,9,15);pool(m,26,14);pool(m,39,15,'sh2');},tower:m=>{pool(m,12,4,'sh3');}};
 for(const id in POOLS)add(id,(old,F)=>{const keep=[];hook=m=>{POOLS[id](m);keep.push(...m.spots);};const m=old();m.spots.push(...keep);
  if(id==='under'&&F.starlit){m.exits.push({x:0,y:12,w:1,h:2,to:'deep',tx:18,ty:9,dir:2});if(!F.mirOpen)m.door={x:1,y:12,w:1,h:2,wet:1,run:deepDoor};}return m;});}
async function deepDoor(){const F=G.S.flags,n=shards();if(n<3)return say('',`물이 거울처럼 굳어 있다. 조각 세 개가 빠진 자리가 있다. (${n}/3)\n거울 너머에서 누가 이쪽을 보고 있는 것 같다.`);if(!F.jjaeng){await say('','조각 세 개가 꼭 맞는다. 그런데 거울이 꿈쩍도 안 한다.');return say('루미','...아직 아닌가 봐. 아빠의 등대에 먼저 가 보자.\n거기 가면 이 애한테 해 줄 말이 생길 것 같아.');}
 sfx('secret');await say('','거울 조각을 하나씩 끼웠다. 거울에 루미가 비친다.\n웃지 않는 루미가.');F.mirOpen=1;openDoor();sfx('impact',.6);await say('루미','...기다려. 지금 갈게.');save();}
MAPS.deep=()=>{const m=newMap(21,17),F=G.S.flags;m.name='호수 바닥';m.bgm='mirror';m.floor=[11,5];m.pathShift=11;m.pathShiftY=-7;m.dark=true;m.mul=F.miru==='friend'?'#8fa8e0':'#4c66b0';m.tint='rgba(8,14,56,.24)';m.rain=.6;
 paint(m,'path',7,9,14,2);paint(m,'path',7,6,7,6);decorate(m,241,(x,y)=>(x>3&&x<17&&y>2&&y<14)||(x>=17&&y>=8&&y<=11),['rock','crag'],['fern','bush'],['pebbleD','flower3','pebbleD']);
 m.sky=(cx,cy)=>{const x=10.5*TS-cx,y=3.6*TS-cy;glow(x,y+40,110,'140,190,255',.3+.08*Math.sin(G.t/30));g.fillStyle='#4b3a5c';g.fillRect(x-46,y-60,92,132);g.fillStyle='#20355f';g.fillRect(x-38,y-52,76,116);g.strokeStyle='#cfe8ff';g.lineWidth=2;for(const[a,b,c,d]of F.miru==='friend'?[]:[[-38,-20,10,8],[10,8,38,-30],[10,8,-6,64]]){g.beginPath();g.moveTo(x+a,y+b);g.lineTo(x+c,y+d);g.stroke();}};paint(m,'block',9,3,3,2);
 m.spots=[{x:9,y:4,w:3,h:1,run:()=>say('',F.miru==='friend'?'거울에 루미가 비친다. 똑같이 웃는다. 이번엔 진짜로.':F.miru?'깨진 거울이다. 가까이 가도 아무도 비치지 않는다.':'커다란 거울이 금이 가 있다.')}];
 if(!F.miru)m.boss={id:'miru',x:10,y:7,zone:[7,7,7,5],run:miruScene};else if(F.miru==='friend')m.npcs=[{img:'miru',x:9,y:6,run:miruChat}];
 m.exits=[{x:20,y:9,w:1,h:2,to:'under',tx:2,ty:12,dir:3}];return m;};
async function miruScene(){const F=G.S.flags;P.dir=1;if(!F.miruSeen){F.miruSeen=1;await say('루미','...안녕.');await say('미루','......');await say('미루','넌 좋겠다. 다 잊고 웃어서.');await say('미루','난 매일 그 밤이야. 네가 두고 갔잖아.');await wait(30);await say('루미','응. 미안해. 데리러 왔어.');await say('미루','거짓말. 넌 또 웃으면서 갈 거잖아!');}else await say('미루',pick(['또 왔네. 또 웃으러 왔어?','몇 번을 와도 그 밤이야.','...안 가네. 왜 안 가?','등불은 어차피 꺼지는데.']));
 healAll();sfx('heal');if(await startBattle(['miru'])!=='win')return;F.miru=who();F.try_miru=0;delete M.boss;const S=G.S;
 if(F.miru==='friend'){bgm('ending');M.npcs.push({img:'miru',x:9,y:6,run:miruChat});paint(M,'block',9,6,1,1);if(!freeAt(P.x,P.y)){P.x=10*TS;P.y=8*TS;}await say('미루','......흐윽. 흐아아앙.');await say('루미','응. 울어도 돼. 나도 울 거야.');await say('루미','이제 자도 돼, 미루. 이불은 같이 덮자.');await wait(40);await say('미루','...있잖아. 하루를 닮은 애, 봤어.\n물가에 둘이 마주 보고 있었어. 똑같은 얼굴로.');await say('루미','둘...?');await say('미루','하나는 안 웃었고... 하나는, 흠뻑 젖어 있었어.\n...하암. 나 이제 졸려.');F.miruFriend=1;gain('quilt');sfx('secret');G.flash=1;await say('','장신구 "둘이 덮는 이불"을 얻었다!\n모두의 방어 +22, 턴마다 모두의 체력이 5% 찬다.');if(!worn('quilt'))await say('','장신구 칸이 꽉 찼다. 메뉴의 "장신구"에서 바꿔 끼우자.');await say('','루미가 새 스킬 "둘이서"를 익혔다!\n미루가 나타나 마법을 한 번 더 써 준다.');}
 else{bgm('sad');await say('','거울이 깨졌다.\n물에는 이제 아무도 비치지 않는다.');await say('루미','이겼다! 하하!');await wait(50);await say('루미','...어라. 왜 하나도 안 슬프지?');F.brokestaff=1;sfx('secret');await say('','루미가 "깨진 거울 지팡이"를 들었다.\n루미의 마력이 크게 올랐다! (별등 지팡이 +50 → +95)');await say('','지팡이 조각에 비친 루미가 활짝 웃는다.\n루미가 웃지 않을 때에도.');}
 healAll();bgm(M.bgm);save();}
async function miruChat(){await say('미루',pick(['...안 자. 하나도 안 졸... 하암.','아빠 노래, 진짜 못했지. ...응. 나도 기억나.','등불 켜 놓고 자도 돼? ...응. 네가 끄지 마.','웃는 거 연습했어. 이렇게. ...이상해?']));const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:'연습 시합. 노히트로 이기면 기록이 남는다.'}],{x:330,y:150,w:290});if(c!==1)return;await say('미루','...안 봐준다?');const r=await rematch('miru');await say('미루',r==='win'?'...졌다. 근데 하나도 안 억울해.':'내가 이겼지? 히히. ...어. 나 방금 웃었다.');save();}
// ── 전투에 끼워 넣기 ── 미루와 싸울 때만 다르게 움직인다
const isMiru=()=>B&&B.foes[0]&&B.foes[0].id==='miru';
{const e0=enemyPhase,t0=turnStart,a0=doAction;
 enemyPhase=async function(){if(!isMiru())return e0();await miruPhase();B.lastPat=B.pat;};
 turnStart=async function(){if(!isMiru())return t0();const f=B.foes[0],m=B.party[0];
  if(B.turn===1){const hint=f.say;f.say='';if(worn('lantern')){await note('정체불명의 등불이 덜덜 떨리기 시작한다...');await note('미루: "...그 등불. 아빠 거잖아."');sfx('level');G.flash=1;G.shake=8;B.evo=1;B.spd=1.1;m.st.hp=Math.round(m.st.hp*1.2);m.hp=m.st.hp;m.st.atk*=1.15;m.st.mag*=1.15;G.S.flags.dadlamp=1;await note('"아빠의 등불"로 진화했다!\n속도, 체력, 공격력이 올랐다!');}
   if(!G.S.flags.miruTip){G.S.flags.miruTip=1;await note('상자가 거울로 나뉜다. 오른쪽 영혼은 좌우가 반대로 움직인다.\n둘 중 하나만 맞아도 아프다!');}f.say=hint;}
  if(!B.dark&&(f.hp<f.max/2||f.mercy>=50)){const hint=f.say;B.dark=1;bgm('final2');sfx('whoosh',.5);G.flash=.6;G.shake=10;f.say='등불... 또 꺼졌어.';await wait(70);f.say='';await note('주위가 깜깜해졌다! 영혼 둘레만 보인다.\n탄에 아슬아슬하게 스치면 불빛이 커진다.');f.say=hint;}
  return t0();};
 doAction=async function(a){if(isMiru()&&a.act==='친구가 되기')await reunion();
  if(a.c===1&&a.k==='twin'){G.flash=.5;sfx('spirit',1.4);popup('미루: 같이!',{x:a.m.x+50,y:a.m.y+20,e:{}},'#9fc4ff');}return a0(a);};}
