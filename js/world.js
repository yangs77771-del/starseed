'use strict';
const TS=48,Z=3;
// 놓을 수 있는 물건: 그림시트, 타일 위치, 크기, 막는 칸 [dx,dy,w,h]
const OBJ={
 tree:['TilesetNature',3,18,3,3,[1,2,1,1]],pinkTree:['TilesetNature',0,18,3,3,[1,2,1,1]],oakTree:['TilesetNature',9,18,3,3,[1,2,1,1]],
 round:['TilesetNature',0,0,2,2,[0,0,2,2]],pine:['TilesetNature',2,0,2,2,[0,0,2,2]],rock:['TilesetNature',16,8,2,2,[0,0,2,2]],
 stump:['TilesetNature',2,8,2,2,[0,1,2,1]],bush:['TilesetNature',1,10,1,1,[0,0,1,1]],fern:['TilesetNature',4,11,1,1,[0,0,1,1]],
 pebbleD:['TilesetNature',15,18,1,1],flower:['TilesetNature',0,11,1,1],flower2:['TilesetNature',3,11,1,1],flower3:['TilesetNature',6,11,1,1],grass:['TilesetNature',8,10,1,1],
 home:['TilesetHouse',0,0,4,3,[0,1,4,2]],dojo:['TilesetHouse',12,0,4,3,[0,1,4,2]],store:['TilesetHouse',16,0,3,3,[0,1,3,2]],innHouse:['TilesetHouse',19,0,4,3,[0,1,4,2]],tan:['TilesetHouse',4,0,4,3,[0,1,4,2]],
 dojoSign:['TilesetHouse',4,4,2,1],torii:['TilesetHouse',0,5,3,2],saveStatue:['TilesetHouse',3,15,2,2,[0,1,2,1]],pillar:['TilesetHouse',0,15,1,3,[0,2,1,1]],
 board:['TilesetElement',0,2,1,1,[0,0,1,1]],barrel:['TilesetHouse',16,15,1,1,[0,0,1,1]],cart:['TilesetElement',0,3,2,2,[0,1,2,1]],ruinA:['TilesetVillageAbandoned',0,0,4,3,[0,1,4,2]],ruinB:['TilesetVillageAbandoned',11,0,3,3,[0,1,3,2]],ruinC:['TilesetVillageAbandoned',4,0,2,3,[0,1,2,2]],ruinBig:['TilesetVillageAbandoned',12,6,4,5,[0,2,4,3]],ruinStatue:['TilesetVillageAbandoned',0,3,2,2,[0,1,2,1]],ruinFrog:['TilesetVillageAbandoned',9,5,2,2,[0,1,2,1]],mossTree:['TilesetVillageAbandoned',4,6,2,2,[0,0,2,2]],
 mossTree2:['TilesetVillageAbandoned',4,9,2,2,[0,0,2,2]],crag:['TilesetNature',15,14,2,2,[0,0,2,2]],crag2:['TilesetNature',15,16,2,2,[0,0,2,2]],column:['TilesetTemple',0,0,1,3,[0,2,1,1]],angel:['TilesetTemple',1,12,2,3,[0,1,2,2]],pebble:['TilesetNature',17,17,1,1,[0,0,1,1]],pebble2:['TilesetNature',18,17,1,1,[0,0,1,1]],starstone:['TilesetHouse',0,19,1,3,[0,2,1,1]],anvil:['TilesetElement',9,1,1,1,[0,0,1,1]],
 scarepole:['scarepole',0,0,1,2,[0,1,1,1]],
 well:['TilesetElement',6,1,1,1,[0,0,1,1]],
};
let M=null; // 지금 맵
const P={x:0,y:0,dir:0,step:0,moving:false,trail:[]};
function autotile(set,at,x,y){let m=0;[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]].forEach(([dx,dy],i)=>{if(at(x+dx,y+dy))m|=1<<i;});
 for(const [b,a] of [[16,3],[32,6],[64,12],[128,9]])if((m&a)!==a)m&=~b;
 if(set[m])return set[m];let best=set[m&15],s=-1;for(const k in set)if((k&15)===(m&15)){let c=0;for(let b=16;b<256;b<<=1)if((k&b)===(m&b))c++;if(c>s){s=c;best=set[k];}}return best;}
function newMap(w,h){return{w,h,path:new Uint8Array(w*h),water:new Uint8Array(w*h),block:new Uint8Array(w*h),objs:[],npcs:[],foes:[],exits:[],spots:[]};}
function paint(m,k,x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<m.w&&j<m.h){m[k][j*m.w+i]=1;if(k==='water')m.block[j*m.w+i]=1;}}
function put(m,n,x,y){const o=OBJ[n];m.objs.push({n,x,y,b:(y+o[4])*TS-(o[5]?0:TS*.8)});if(o[5]){const[a,b,w,h]=o[5];paint(m,'block',x+a,y+b,w,h);}}
function rng(s){return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0)>>>0)/4294967296;}
function decorate(m,seed,open,trees,small=['bush','fern'],deco=['flower','flower2','flower3','grass','grass']){const r=rng(seed),sh=(x,y)=>x<0||y<0||x>=m.w||y>=m.h;
 // 열린 곳이 아니면 나무로 채운다
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const f=(a,b)=>sh(a,b)||(!open(a,b)&&!m.block[b*m.w+a]);
  if(f(x,y)&&f(x+1,y)&&f(x,y+1)&&f(x+1,y+1))put(m,trees[r()*trees.length|0],x,y);else if(!open(x,y)&&!m.block[y*m.w+x])put(m,small[r()*small.length|0],x,y);}
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const i=y*m.w+x;if(open(x,y)&&!m.path[i]&&!m.block[i]&&r()<.12)put(m,deco[r()*deco.length|0],x,y);}}
// 길(rs)과 공터(cl) 사각형으로 들판을 만든다
function wild(m,seed,rs,cl,trees,small,deco){const inn=(q,x,y,p)=>x>=q[0]-p&&y>=q[1]-p&&x<q[0]+q[2]+p&&y<q[1]+q[3]+p;
 decorate(m,seed,(x,y)=>(rs.some(q=>inn(q,x,y,1))||cl.some(q=>inn(q,x,y,0)))&&(x>0&&y>0&&x<m.w-1&&y<m.h-1||rs.some(q=>inn(q,x,y,0))),trees,small,deco);}
const MAPS={
 village(){const m=newMap(30,23);m.name='별마루 마을';m.bgm='village';m.floor=[0,12];
  paint(m,'path',4,7,22,2);paint(m,'path',12,7,6,8);paint(m,'path',16,11,14,2);paint(m,'path',14,15,2,4);
  put(m,'home',3,4);put(m,'store',10,4);put(m,'dojo',17,4);m.objs.push({n:'dojoSign',x:18,y:4.55,b:7*TS+1});put(m,'innHouse',23,4);put(m,'tan',20,15);
  paint(m,'water',4,13,6,5);put(m,'pillar',14,9);put(m,'saveStatue',17,13);put(m,'board',26,10);put(m,'barrel',8,6);put(m,'barrel',13,6);put(m,'cart',24,16);put(m,'anvil',21,18);
  put(m,'pinkTree',10,15);put(m,'pinkTree',1,8);paint(m,'path',0,11,12,2);put(m,'pinkTree',25,18);put(m,'tree',17,17);
  decorate(m,7,(x,y)=>(x>1&&y>1&&x<28&&y<21)||((x>=28||x<=1)&&(y===11||y===12)),['round','round','pine']);
  m.npcs=[{sheet:'dummy',x:22,y:7,big:true,run:dummyTalk},{img:'elder',x:13,y:11,run:elderTalk},{img:'shop',x:11,y:7,run:()=>shopTalk()},{img:'master',x:19,y:7,run:masterTalk},{img:'inn',x:25,y:7,run:innTalk},{img:'kid',x:11,y:19,run:kidTalk},{img:'smith',x:22,y:18,run:()=>smithTalk()}];
  m.spots=[{x:21,y:18,w:1,h:1,run:()=>smithTalk()},{x:17,y:14,w:2,h:1,run:saveTalk},{x:26,y:10,w:1,h:1,run:()=>say('','→ 동쪽: 달그림자 숲\n밤에는 몬스터가 나오니 조심하세요.\n(친해지면 괜찮아요. 아마도.)')},{x:14,y:11,w:1,h:1,run:lampTalk}];
  part(m,'hat',3,20);
  m.exits=[{x:29,y:11,w:1,h:2,to:'forest',tx:2,ty:15,dir:3}];return m;},
 forest(){const m=newMap(40,30);m.name='달그림자 숲';m.bgm='forest';m.floor=[11,12];m.dark=true;m.pathShift=11;
  const rs=[[0,15,9,2],[8,8,2,16],[8,8,12,2],[8,22,14,2],[18,8,2,8],[18,14,12,2],[20,20,2,4],[20,20,12,2],[28,14,2,8],[28,7,2,8],[28,7,8,2],[34,0,2,9]];
  const cl=[[5,12,8,8],[14,5,9,7],[13,20,9,7],[24,11,9,8],[31,18,7,6],[31,3,8,8]];
  rs.forEach(q=>paint(m,'path',...q));
  put(m,'saveStatue',37,5);put(m,'stump',10,13);put(m,'rock',25,16);put(m,'torii',33,1);
  const inn=(q,x,y,p)=>x>=q[0]-p&&y>=q[1]-p&&x<q[0]+q[2]+p&&y<q[1]+q[3]+p;
  decorate(m,23,(x,y)=>(rs.some(q=>inn(q,x,y,1))||cl.some(q=>inn(q,x,y,0)))&&(x>0&&y>0&&x<39&&y<29||rs.some(q=>inn(q,x,y,0))),['pine','pine','round']);
  m.foes=[[['slime'],11,16],[['slime'],16,9],[['bat'],20,12],[['mushroom'],15,22],[['slime','bat'],25,14],[['mushroom'],25,21],[['bat','bat'],30,10],[['slime','slime'],33,20]];
  m.chests=[{id:'c1',x:21,y:6,item:'stew',n:2},{id:'c2',x:35,y:21,item:'ward',n:2},{id:'c3',x:14,y:26,gold:60}];
  m.spots=[{x:37,y:6,w:2,h:1,run:saveTalk}];
  part(m,'eye',12,18);
  m.exits=[{x:0,y:15,w:1,h:2,to:'village',tx:27,ty:11,dir:2},{x:34,y:0,w:2,h:1,to:'ruins',tx:2,ty:18,dir:3}];
  if(!G.S.flags.frog)m.boss={id:'frog',x:35,y:3,zone:[32,4,6,2],run:frogScene};else if(G.S.flags.frog==='friend')m.npcs=[{sheet:'frog',x:33,y:4,big:true,run:()=>G.S.flags.memo==='frog'&&!G.S.flags.ch2end?say('하루','우와, 말하는 개구리다! ...왜 울상이지?'):say('꿀꺽이','개굴! 친구는 언제든 통과다굴!')}];return m;},
 lair(){const m=newMap(20,16);m.name='쿵쿵이의 공터';m.bgm='forest';m.floor=[11,12];m.dark=true;m.pathShift=11;
  paint(m,'path',9,10,2,6);paint(m,'path',6,4,8,7);put(m,'rock',4,4);put(m,'rock',14,8);put(m,'stump',4,9);
  decorate(m,5,(x,y)=>(x>3&&x<16&&y>2&&y<13)||((x===9||x===10)&&y>=10)||((x===8||x===11)&&y>=10&&y<15),['pine','round','pine']);
  const F=G.S.flags;if(!F.boss)m.boss={id:'boss',x:10,y:6,zone:[4,7,12,3],run:bossScene};else{if(F.boss==='friend')m.npcs=[{sheet:'boss',x:10,y:5,big:true,run:()=>say('쿵쿵이','쿨쿨... 아, 너희구나.\n덕분에 매일 푹 자고 있어. 고마워!')}];if(!F.shade)m.boss={id:'shade',x:10,y:8,zone:[3,9,14,3],run:shadeScene};}
  put(m,'saveStatue',12,10);m.spots=[{x:12,y:11,w:2,h:1,run:saveTalk}];
  m.exits=[{x:9,y:15,w:2,h:1,to:'temple',tx:19,ty:2,dir:0,half:1}];return m;},
 ruins(){const m=newMap(46,26);m.name='잊힌 마을';m.bgm='ruins';m.floor=[0,12];m.dark=true;m.tint='rgba(58,28,70,.36)';const F=G.S.flags;
  const rs=[[0,18,12,2],[10,11,2,9],[10,11,10,2],[18,4,2,9],[18,4,14,2],[30,4,2,14],[16,20,14,2],[10,18,8,2],[16,18,2,4],[28,16,2,6],[28,16,12,2],[38,10,2,8],[38,10,5,2],[41,0,2,12]];
  const cl=[[2,14,9,8],[12,5,7,6],[20,6,10,9],[13,21,12,4],[31,18,10,6],[33,6,11,8]];
  rs.forEach(q=>paint(m,'path',...q));put(m,'saveStatue',4,15);put(m,'ruinC',7,14);put(m,'ruinA',21,8);put(m,'ruinB',26,11);put(m,'ruinB',13,6);put(m,'ruinBig',33,18);put(m,'ruinFrog',15,23);put(m,'saveStatue',34,12);put(m,'ruinStatue',26,7);put(m,'anvil',6,20);put(m,'ruinC',22,22);
  wild(m,31,rs,cl,['mossTree','mossTree2','round']);
  m.npcs=[{img:'smith',x:5,y:20,run:async()=>{if(!F.smith2){F.smith2=1;await say('대장장이','자네도 왔나? 나도 재료를 구하러 왔지. 여기서도 두드려 주겠네!');}return smithTalk();}}];
  m.foes=[[['snake'],15,11],[['lantern'],18,7],[['snake','lantern'],25,4],[['lizard'],30,8],[['lizard','snake'],29,14],[['lantern'],16,19],[['lizard'],24,20],[['snake','snake'],33,16],[['lantern','lizard'],38,15]];
  m.chests=[{id:'r1',x:17,y:6,item:'stew',n:3},{id:'r2',x:20,y:23,gold:150},{id:'r3',x:39,y:22,item:'ward',n:3},{id:'r4',x:28,y:6,item:'candy',n:2}];
  m.spots=[{x:4,y:16,w:2,h:1,run:saveTalk},{x:34,y:13,w:2,h:1,run:saveTalk},{x:6,y:20,w:1,h:1,run:()=>smithTalk()}];
  if(F.scare==='friend')m.npcs.push({sheet:'scare',x:19,y:23,big:true,run:scareChat});else{put(m,'scarepole',19,22);m.spots.push({x:19,y:23,w:1,h:1,run:scareTalk});}
  if(!F.lumi)m.boss={id:'lumi',x:41,y:7,zone:[38,8,7,2],run:lumiScene};
  m.exits=[{x:0,y:18,w:1,h:2,to:'forest',tx:34,ty:2,dir:0,half:1},{x:41,y:0,w:2,h:1,to:'temple',tx:19,ty:27,dir:1,half:1}];return m;},
 temple(){const m=newMap(40,30);m.name='별지기 유적';m.bgm='temple';m.floor=[11,19];m.dark=true;m.tint='rgba(14,24,84,.42)';m.pathShift=11;m.pathShiftY=7;const F=G.S.flags;
  const rs=[[19,10,2,20],[6,18,28,2],[6,8,2,12],[32,8,2,12],[27,18,2,9],[19,0,2,10]],cl=[[3,5,8,6],[29,5,8,6],[24,24,8,4],[14,15,12,8],[13,1,14,7],[9,16,5,6]];
  rs.forEach(q=>paint(m,'path',...q));put(m,'saveStatue',15,16);put(m,'angel',23,15);put(m,'column',16,20);put(m,'column',23,20);put(m,'column',14,2);put(m,'column',25,2);put(m,'column',17,11);put(m,'column',22,11);put(m,'board',21,21);
  [[6,5],[33,5],[28,25]].forEach(([x,y],i)=>{put(m,'starstone',x,y-1);m.objs[m.objs.length-1].stone=i+1;});
  wild(m,47,rs,cl,['crag','crag2','rock'],['pebble','pebble2'],['pebbleD','grass']);
  if(!F.gate)paint(m,'block',17,9,6,1);
  m.foes=[[['spirit'],19,23],[['eye'],12,18],[['spirit','eye'],6,14],[['skull'],8,8],[['eye','eye'],26,18],[['skull','spirit'],33,14],[['spirit','spirit','eye'],31,8],[['skull','skull'],28,21],[['eye','skull'],25,25]];
  m.chests=[{id:'t1',x:4,y:6,item:'ward',n:3},{id:'t2',x:35,y:6,item:'feather',n:2},{id:'t3',x:30,y:26,gold:300},{id:'t4',x:10,y:21,item:'stew',n:3}];
  m.spots=[{x:15,y:17,w:2,h:1,run:saveTalk},{x:21,y:21,w:1,h:1,run:()=>say('','"별은 해가 지는 곳에서 잠들고,\n해가 뜨는 곳에서 눈을 뜨며,\n해가 가장 높이 뜨는 곳에서 노래한다."')},{x:6,y:6,w:1,h:1,run:()=>stoneTouch(1)},{x:33,y:6,w:1,h:1,run:()=>stoneTouch(2)},{x:28,y:26,w:1,h:1,run:()=>stoneTouch(3)},...(F.gate?[]:[{x:17,y:9,w:6,h:1,run:()=>say('','커다란 돌문이다. 세 개의 별기둥 그림이 새겨져 있다.')}])];
  if(!F.tengu)m.boss={id:'tengu',x:20,y:4,zone:[13,5,14,3],run:tenguScene};else if(F.tengu==='friend')m.npcs=[{sheet:'tengu',x:16,y:5,big:true,run:()=>say('붉은날개','흥, 또 왔느냐. ...차라도 마시고 가거라.')}];
  part(m,'heart',25,27);
  m.exits=[{x:19,y:29,w:2,h:1,to:'ruins',tx:41,ty:2,dir:0,half:1},{x:19,y:0,w:2,h:1,to:'lair',tx:9,ty:13,dir:1,half:1}];return m;},
};
function enterMap(n,x,y,dir,half){const S=G.S;M=MAPS[n]();M.id=n;S.map=n;Object.assign(P,{x:x*TS+(half?TS/2:0),y:y*TS,dir,moving:false});P.trail=[];for(let i=0;i<36;i++)P.trail.push([P.x,P.y,dir]);
 M.foes=M.foes.map(([ids,fx,fy])=>({ids,key:n+fx+','+fy,x:fx*TS,y:fy*TS,hx:fx*TS,hy:fy*TS,dir:0,t:Math.random()*100|0,vx:0,vy:0}));
 (M.chests||[]).forEach(c=>{M.block[c.y*M.w+c.x]=1;});M.npcs.forEach(c=>paint(M,'block',c.big?c.x-1:c.x,c.y,c.big?2:1,1));setDoor();M.title=150;M.grace=60;bgm(M.bgm);save();}
const solid=(x,y)=>{const i=Math.floor(x/TS),j=Math.floor(y/TS);return i<0||j<0||i>=M.w||j>=M.h||!!M.block[j*M.w+i];};
const freeAt=(x,y)=>!solid(x+11,y+26)&&!solid(x+37,y+26)&&!solid(x+11,y+45)&&!solid(x+37,y+45);
function moveBody(o,dx,dy){let r=false;if(dx&&freeAt(o.x+dx,o.y)){o.x+=dx;r=true;}if(dy&&freeAt(o.x,o.y+dy)){o.y+=dy;r=true;}return r;}
// 벽이나 사람과 겹쳐 못 움직일 때 가장 가까운 빈 칸으로 꺼낸다. 사방이 막힌 작은 틈은 건너뛴다.
function unstick(max=1e9){if(!M||freeAt(P.x,P.y))return true;const room=(x,y)=>{const v=new Set([y*M.w+x]),q=[[x,y]];while(q.length&&v.size<12){const[a,b]=q.pop();for(const[c,d]of DV){const i=(b+d)*M.w+a+c;if(!v.has(i)&&freeAt((a+c)*TS,(b+d)*TS)){v.add(i);q.push([a+c,b+d]);}}}return v.size>=12;};
 const L=[];for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const d=Math.hypot(x*TS-P.x,y*TS-P.y);if(d<=max&&freeAt(x*TS,y*TS))L.push([d,x,y]);}L.sort((a,b)=>Math.round(a[0]-b[0])||b[2]-a[2]);const k=L.find(q=>room(q[1],q[2]));if(!k)return false;P.x=k[1]*TS;P.y=k[2]*TS;P.trail=P.trail.map(()=>[P.x,P.y,P.dir]);return true;}
const DV=[[0,1],[0,-1],[-1,0],[1,0]];
function worldUpdate(active){if(!M)return;if(M.title>0)M.title--;if(!active){P.moving=false;return;}
 if(!G.clip)unstick();if(M.grace>0)M.grace--;
 let dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0);P.moving=false;
 if(dx||dy){if(dx&&!dy)P.dir=dx>0?3:2;else if(dy&&!dx)P.dir=dy>0?0:1;else if((P.dir>1)!==true)P.dir=dy>0?0:1;else P.dir=dx>0?3:2;
  const sp=(held.no?4.6:3.1)*(dx&&dy?.75:1);
  if(moveBody(P,dx*sp,dy*sp)){P.moving=true;P.step+=sp;P.trail.unshift([P.x,P.y,P.dir]);P.trail.length=36;}}
 const cx=Math.floor((P.x+24)/TS),cy=Math.floor((P.y+36)/TS);
 for(const e of M.exits)if(cx>=e.x&&cx<e.x+e.w&&cy>=e.y&&cy<e.y+e.h){script(async()=>{sfx('whoosh');await fadeTo(1);enterMap(e.to,e.tx,e.ty,e.dir,e.half);await fadeTo(0);});return;}
 if(M.boss&&cx>=M.boss.zone[0]&&cx<M.boss.zone[0]+M.boss.zone[2]&&cy>=M.boss.zone[1]&&cy<M.boss.zone[1]+M.boss.zone[3]){script(M.boss.run);return;}
 for(const f of M.foes){f.t++;const px=P.x-f.x,py=P.y-f.y,d=Math.hypot(px,py);
  if(d<190&&!M.grace){if(!f.alert){f.alert=50;sfx('move',.7);}const s=1.75;f.vx=px/d*s;f.vy=py/d*s;}
  else if(f.t%90===0){const hx=f.hx-f.x,hy=f.hy-f.y,h=Math.hypot(hx,hy);if(h>110){f.vx=hx/h;f.vy=hy/h;}else{const a=Math.random()*7;f.vx=Math.random()<.4?0:Math.cos(a)*.8;f.vy=f.vx?Math.sin(a)*.8:0;}}
  if(d>=260)f.alert=0;else if(f.alert>1)f.alert--;
  moveBody(f,f.vx,f.vy);if(f.vx||f.vy)f.dir=Math.abs(f.vx)>Math.abs(f.vy)?(f.vx>0?3:2):(f.vy>0?0:1);
  if(d<34&&!M.grace){script(()=>encounter(f));return;}}
 if(hit.menu){sfx('ok');script(openMenu);return;}
 if(hit.ok){const [vx,vy]=DV[P.dir],tx=Math.floor((P.x+24+vx*38)/TS),ty=Math.floor((P.y+32+vy*34)/TS);
  const n=M.npcs.find(c=>c.big?Math.abs(tx+.5-c.x)<=1&&ty===c.y:c.x===tx&&c.y===ty);if(n){if(!n.big)n.dir=[1,0,3,2][P.dir];script(async()=>n.run());return;}
  const c=(M.chests||[]).find(c=>c.x===tx&&c.y===ty);if(c){script(()=>openChest(c));return;}
  const s=M.spots.find(s=>tx>=s.x&&tx<s.x+s.w&&ty>=s.y&&ty<s.y+s.h);if(s){script(async()=>s.run());return;}const p=G.room&&G.room.near();if(p)script(()=>palMenu(p));}}
async function openChest(c){const S=G.S;if(S.flags[c.id])return say('','텅 비어 있다.');S.flags[c.id]=1;sfx('secret');if(c.gold){const n=Math.round(c.gold*GOLD/10)*10;S.gold+=n;await say('',`${n}골드를 찾았다!`);}else{S.items[c.item]=(S.items[c.item]||0)+c.n;await say('',`${ITEMS[c.item].name} ${c.n}개를 찾았다!`);}}
// 같은 자리의 몬스터를 다시 이기면 골드가 줄어든다. 경험치와 전리품은 그대로다
const PAY=[1,.4,.1];
async function encounter(f){sfx('spirit');G.flash=.7;await wait(20);const fg=G.S.flags.fg||{},c=fg[f.key]||0;const r=await startBattle(f.ids,{pay:PAY[Math.min(c,PAY.length-1)]});if(r==='win'){if(c<PAY.length-1)G.S.flags.fg={...G.S.flags.fg,[f.key]:c+1};save();M.foes=M.foes.filter(q=>q!==f);M.grace=70;}}
function worldDraw(){if(!M)return;const W=M.w*TS,H=M.h*TS,cx=Math.round(clamp(P.x+24-320,0,Math.max(0,W-640))),cy=Math.round(clamp(P.y+24-240,0,Math.max(0,H-480)));M.cx=cx;M.cy=cy;
 const fl=IMG.TilesetFloor,wa=IMG.TilesetWater,sh=M.pathShift||0;
 const at=k=>(x,y)=>M[k][clamp(y,0,M.h-1)*M.w+clamp(x,0,M.w-1)];
 for(let y=cy/TS|0;y<=(cy+480)/TS&&y<M.h;y++)for(let x=cx/TS|0;x<=(cx+640)/TS&&x<M.w;x++){const dx=x*TS-cx,dy=y*TS-cy,i=y*M.w+x;
  g.drawImage(fl,M.floor[0]*16,M.floor[1]*16,16,16,dx,dy,TS,TS);
  if(M.path[i]){const t=autotile(PATH_TILES,at('path'),x,y);g.drawImage(fl,(t[0]+sh)*16,(t[1]+(M.pathShiftY||0))*16,16,16,dx,dy,TS,TS);}
  else if(M.water[i]){const t=autotile(WATER_TILES,at('water'),x,y);g.drawImage(wa,t[0]*16,t[1]*16,16,16,dx,dy,TS,TS);}
  else if((x*7+y*13)%11===0&&!M.plain)g.drawImage(fl,(M.floor[0]+1+(x+y)%4)*16,M.floor[1]*16,16,16,dx,dy,TS,TS);}
 if(M.ground)M.ground(cx,cy);
 for(const[x,y]of M.pools||[])drawPool(x*TS-cx,y*TS-cy);
 const L=[];
 for(const o of M.objs){if(o.n==='gachaoff'){const x=o.x*TS-cx+48,y=o.y*TS-cy;L.push([o.b,()=>{const i=IMG.gachaoff,s=2.2,on=tickets()===3&&!G.S.flags.gacha;if(on)glow(x,y+80,60+Math.sin(G.t/14)*12,'255,138,224');g.drawImage(i,x-i.width*s/2,y+144-i.height*s,i.width*s,i.height*s);}]);continue;}const q=OBJ[o.n],dx=o.x*TS-cx,dy=o.y*TS-cy;if(dx>640||dy>480||dx+q[3]*TS<0||dy+q[4]*TS<0)continue;
  L.push([o.b,()=>{g.drawImage(IMG[q[0]],q[1]*16,q[2]*16,q[3]*16,q[4]*16,dx,dy,q[3]*TS,q[4]*TS);
   if(o.stone){const on=G.S.flags['stone'+o.stone]||G.S.flags.gate;glow(dx+24,dy+4,on?80+Math.sin(G.t/20)*8:0,'130,210,255');star(dx+24,dy,on?15:10,on?'#a8e4ff':'#5b5870');}
   if(o.n==='pillar'){const on=M.id==='under'?G.S.flags.starlit:G.S.flags.ending&&!inC4()||M.id==='moon';glow(dx+24,dy+4,on?120+Math.sin(G.t/20)*12:0,'255,226,120');star(dx+24,dy+2+(on?Math.sin(G.t/25)*4:0),on?17:12,on?'#ffe27a':'#5b5870');}
   if(LAMPS[o.n]&&!(G.S.flags.ch2end&&o.n==='lampR'))glow(dx+24,dy+22,54+Math.sin(G.t/16+o.x)*6,LAMPS[o.n],.42);
   if(o.n==='saveStatue')glow(dx+48,dy+36,46+Math.sin(G.t/18)*7,'130,225,255');}]);}
 const shadow=(x,y,w=30)=>{g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x+24-cx,y+45-cy,w/2,6,0,0,7);g.fill();};
 const wr=(on,s)=>on?(s/14|0)%4:0;
 L.push([P.y+TS,()=>{shadow(P.x,P.y);actor(imgOf(crew()[0]),P.dir,wr(P.moving,P.step),P.x-cx,P.y-cy,Z);}]);
 crew().slice(1).forEach((k,i)=>{const tr=P.trail[13+i*13];if(tr)L.push([tr[1]+TS-1-i,()=>{shadow(tr[0],tr[1]);actor(k,tr[2],wr(P.moving,P.step),tr[0]-cx,tr[1]-cy,Z);}]);});
 for(const n of M.npcs)if(n)L.push([(n.y+1)*TS,()=>{if(n.big){drawSheet(ENEMIES[n.sheet],n.x*TS-cx,(n.y+1)*TS-cy,3);return;}shadow(n.x*TS,n.y*TS);actor(n.img,n.dir||0,0,n.x*TS-cx,n.y*TS-cy+(G.t%80<40?0:-1),Z);}]);
 for(const f of M.foes)L.push([f.y+TS,()=>{shadow(f.x,f.y);const e=ENEMIES[f.ids[0]];actor(e.img,f.dir,(f.t/9|0)%4,f.x-cx,f.y-cy-(e.fly?12+Math.sin(f.t/9)*4:0),Z);if(f.alert>1)text('!',f.x-cx+24,f.y-cy-32,{align:'center',color:'#ff5a5a'});}]);
 for(const p of M.parts||[])if(!G.S.flags['p_'+p.k])L.push([(p.y+1)*TS,()=>{const x=p.x*TS+24-cx,y=p.y*TS+30-cy,k=Math.sin(G.t/16+p.x);if(k>0){glow(x,y,20*k,'255,226,120',.5);star(x,y,3+5*k,'#fff3c0');}}]);
 for(const c of M.chests||[])L.push([(c.y+1)*TS,()=>g.drawImage(IMG.chest,G.S.flags[c.id]?16:0,0,16,14,c.x*TS-cx,c.y*TS-cy+6,48,42)]);
 if(M.boss)L.push([(M.boss.y+1)*TS,()=>{const b=M.boss,e=ENEMIES[b.id],x=b.x*TS-cx,y=(b.y+1)*TS-cy;if(b.hide)return;if(!e.sheet){shadow(b.x*TS,b.y*TS);actor(e.img,b.dir||0,0,x,y-TS,Z);return;}if(e.filter)g.filter=e.filter;drawSheet(e,x,y,3);g.filter='none';}]);
 if(M.door)L.push([(M.door.y+1)*TS,()=>drawDoor(cx,cy)]);
 if(M.id==='temple'&&!G.S.flags.gate)L.push([10*TS,()=>{const x=17*TS-cx,y=8*TS-cy;g.fillStyle='#2b2438';g.fillRect(x,y,6*TS,2*TS);for(let i=0;i<6;i++){g.fillStyle=i%2?'#6f6078':'#7d6d86';g.fillRect(x+i*TS+3,y+4,TS-6,2*TS-8);}for(let i=0;i<3;i++)star(x+(1.5+i*1.5)*TS,y+TS,12,G.S.flags['stone'+(i+1)]?'#a8e4ff':'#3d3550');}]);
 if(G.room)G.room.actors(L,cx,cy,shadow);
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 if(M.mul){g.globalCompositeOperation='multiply';g.fillStyle=M.mul;g.fillRect(0,0,640,480);g.globalCompositeOperation='source-over';}
 if(M.dark){g.fillStyle=M.tint||'rgba(22,20,72,.38)';g.fillRect(0,0,640,480);g.globalCompositeOperation='screen';glow(P.x+24-cx,P.y+24-cy,150,'120,110,190',.35);for(const p of M.parts||[])if(/^e\d$/.test(p.k)&&!G.S.flags['p_'+p.k]){const x=p.x*TS+24-cx,y=p.y*TS+30-cy;glow(x,y,62+Math.sin(G.t/18)*12,'255,190,90',.75);star(x,y,8+Math.sin(G.t/16)*2,'#fff3c0');}g.globalCompositeOperation='source-over';
  for(let i=0;i<16;i++){const x=((i*173+G.t*.3+Math.sin(G.t/60+i)*30-cx*.8)%680+680)%680-20,y=((i*97+Math.sin(G.t/45+i*2)*24-cy*.8)%520+520)%520-20;g.fillStyle=`rgba(190,255,150,${.35+.35*Math.sin(G.t/20+i*3)})`;g.fillRect(x|0,y|0,4,4);}}
 if(M.rain)drawUnder(cx,cy);if(M.sky)M.sky(cx,cy);if(G.room)G.room.names(cx,cy);
 if(M.title>0&&!G.layers.length){g.globalAlpha=clamp(M.title/30,0,1);box(200,20,240,54);text(M.name,320,35,{align:'center'});g.globalAlpha=1;}}
function glow(x,y,r,c,a=.5){if(r<=0)return;const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
function star(x,y,r,c){g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.fill();}
// ───── 마을 사람들과 이야기 ─────
// 지금 할 일 (메뉴에 표시)
function objective(){const S=G.S,F=S.flags;if(F.solo)return objective3();if(F.ending)return objective2();if(F.shade)return'마을 촌장에게 돌아가기';if(F.boss)return'별그림자와 마주하기';if(F.tengu)return'공터에서 쿵쿵이 만나기';if(F.gate)return'유적의 지킴이 만나기';if(F.lumi)return M&&M.id==='temple'?'별기둥 세 개 밝히기':'북쪽 별지기 유적으로';if(F.frog)return'잊힌 마을 조사하기';if(!F.crafted)return'대장간에서 무기 만들기';return'달그림자 숲 북쪽으로';}
async function elderTalk(){const S=G.S,F=S.flags;
 // 예전 저장에서 이어 하는 사람도 전설을 한 번은 듣는다
 if(!F.legend&&!F.memo&&(!F.shade||F.ending)){await say('촌장','참, 하루야. 네가 어릴 때 들려주던 옛이야기 기억하느냐?');await fadeTo(1);await legendScene();await fadeTo(0);save();return say('촌장','다섯을 하나도 해치지 않고, 한 대도 맞지 않는다니.\n허허, 그냥 옛이야기란다. ...아마도.');}
 if(F.shade&&!F.ending)return endingScene();
 if(F.ending&&F.memo==='elder'&&!F.ch2end)return say('촌장','하루야, 왜 그렇게 빤히 보느냐? ...누구세요, 라니? 허허, 농담도 참.');
 if(F.ending&&!F.ch2)return say('촌장','루미가 서쪽 고갯길 앞에서 기다리더구나. 어서 가 보렴!');
 if(F.ending)return say('촌장','별등이 다시 빛나는구나.\n너희는 우리 마을의 자랑이란다!');
 if(S.lv>=3&&S.job==='novice')return say('촌장','오호, 제법 단단해졌구나!\n빨간 지붕 도장의 스승님을 찾아가 보렴. 전직을 시켜 주실 게다.');
 if(F.lumi)return say('촌장','루미라고 했지? 하루 곁에 있어 줘서 고맙구나.\n별지기 유적은 잊힌 마을 북쪽에 있단다.');
 await say('촌장','발자국은 숲 북쪽으로 이어진단다. 하지만 그 길은 문지기 꿀꺽이가 지키고 있지.');
 await say('촌장','몬스터를 이기면 전리품이 나온다. 마을 남쪽 대장장이에게 가져가면 무기로 만들어 줄 게다.');}
async function lampTalk(){if(G.S.flags.shade&&!G.S.flags.ending)return endingScene();await say('',G.S.flags.ending?'별등이 따뜻하게 빛나고 있다.':'별등이다. 별씨앗이 사라져 빛을 잃었다.');}
async function innTalk(){await say('여관주인','어서 와! 얼굴이 피곤해 보이네. 푹 쉬고 가렴. 공짜야!');await fadeTo(1);sfx('heal');healAll();await wait(40);await fadeTo(0);await say('여관주인','개운하지? 언제든 또 오렴!');}
async function kidTalk(){await say('꼬마',pick(['나쁜 공격을 아슬아슬하게 피하면 TP가 찬대! 우리 형이 그랬어!','숲 너머에서 수상한 여자애를 봤다는 소문이 있어. 별씨앗을 찾고 있대!','같은 말만 계속하면 몬스터도 지루해한대. 나도 그래!','스킬을 쉰 번 쓰면 각성한대! 멋지다!','파란 빛은 가만히 있으면 안 아프대. 진짜로!','전직은 몇 번이든 다시 할 수 있대. 배운 스킬도 안 사라진대!','포자돌이는 모자 칭찬을 엄청 좋아해. 진짜야!','X 키를 누르고 걸으면 달릴 수 있어! 슈우웅!','잊힌 마을에 빈 막대기가 서 있대. 밤마다 숫자 세는 소리가 난대... 으으.']));}
const WARPS={village:['별마루 마을',17,15],forest:['달그림자 숲',37,7],ruins:['잊힌 마을',4,17],temple:['별지기 유적',15,18],lair:['쿵쿵이의 공터',12,12]};
async function saveTalk(){const S=G.S;S.flags['w_'+M.id]=1;sfx('heal');healAll();save();await say('','푸른 구슬의 빛이 온몸을 감싼다.\n체력이 모두 회복되고, 모험이 저장되었다.');
 const ks=Object.keys(WARPS).filter(k=>S.flags['w_'+k]&&k!==M.id&&!!WARPS[k][3]===solo());if(!ks.length)return;const i=await choose([{label:'그만두기'},...ks.map(k=>({label:WARPS[k][0],desc:'다른 석상으로 순간 이동한다.'}))],{x:330,y:130,w:296});if(i<1)return;
 const [,x,y]=WARPS[ks[i-1]];sfx('spirit');await fadeTo(1);enterMap(ks[i-1],x,y,0);await fadeTo(0);}
async function stoneTouch(n){const F=G.S.flags;if(F.gate||F['stone'+n])return say('','별기둥이 푸르게 빛나고 있다.');const need=!F.stone1?1:!F.stone2?2:3;
 if(n===need){F['stone'+n]=1;sfx('secret');G.flash=.6;await say('',`별기둥에 빛이 돌아왔다! (${n}/3)`);if(n===3){F.gate=1;G.shake=14;sfx('impact',.7);await wait(40);paint0(17,9,6,1);M.spots=M.spots.filter(s=>s.y!==9);await say('','쿠구구궁... 어딘가에서 돌문이 열렸다!');}save();}
 else{F.stone1=F.stone2=F.stone3=0;sfx('fail');G.shake=8;await say('','별빛이 흩어지며 기둥이 모두 꺼졌다!\n순서가 틀린 것 같다. 가운데 석판을 다시 읽어 보자.');sfx('spirit');await startBattle(['spirit','eye']);}}
function paint0(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(!M.objs.some(o=>{const q=OBJ[o.n],b=q[5];return b&&i>=o.x+b[0]&&i<o.x+b[0]+b[2]&&j>=o.y+b[1]&&j<o.y+b[1]+b[3];}))M.block[j*M.w+i]=0;}
async function shopTalk(ch=1){const S=G.S;await say('상인',ch>2?'야시장에서 배 타고 왔어요! 우산은 안 팔려서 반값... 아니, 제값!':ch>1?'야시장 특별 할인은... 역시 없습니다!':'어서 오세요! 모험가 할인은... 없습니다!');let at=0;
 for(;;){const rows=[...Object.entries(ITEMS).filter(([k,v])=>(!v.need||S.flags[v.need])&&(v.ch||1)<=ch).map(([k,v])=>({k,v,label:v.name,right:v.price+'G',desc:v.desc+`\n(가진 수: ${S.items[k]||0}${v.max?', '+v.max+'개까지 팔아요':''})`,off:S.gold<v.price||v.max&&(S.items[k]||0)>=v.max})),...Object.entries(GEAR).filter(([k,v])=>!v.secret&&(!v.need||S.flags[v.need])&&(v.ch||1)<=ch).map(([k,v])=>({k,v,gear:1,label:v.name,right:S.gear[k]?'구입함':v.price+'G',desc:v.desc,off:S.gear[k]||S.gold<v.price}))];
  at=await choose(rows,{x:120,y:70,w:400,start:at,under:()=>{box(120,14,400,52);text('가진 돈',142,28);text(S.gold+' G',500,28,{align:'right',color:'#ffd866'});}});
  if(at<0)return;const r=rows[at];S.gold-=r.v.price;sfx('coin');if(r.gear){gain(r.k);healClamp();if(!worn(r.k))await say('상인','장신구 칸이 꽉 찼네요! 메뉴의 "장신구"에서 바꿔 끼우세요.');}else S.items[r.k]=(S.items[r.k]||0)+1;}}
// 하루의 모습 고르기. 능력치는 직업을 따르고, 모습은 겉보기만 바뀐다
async function skinPick(was=skinOf(G.S)){const S=G.S,L=[...new Set([S.job,was,'novice'])],at=Math.max(0,L.indexOf(was)),nm=k=>k==='novice'?'기본 모습':JOBS[k].name+' 모습';
 const i=await choose(L.map(k=>({label:nm(k)+(k===was?' 그대로':'으로'),desc:'겉모습만 바뀐다. 능력치와 스킬은 그대로!'})),{x:300,y:170,w:330,start:at,under:i=>{box(90,110,190,200);actor(JOBS[L[i]].img,0,[0,1,2,3][(G.t/10|0)%4],121,142,8);}});
 S.skin=i<0?was:L[i];if(S.skin!==was){sfx('power');G.flash=.6;}return S.skin!==was;}
async function masterTalk(){const S=G.S;
 if(S.lv<3){await say('스승',`전직을 하고 싶다고? 허허, 레벨 3은 되어야지. 지금은 레벨 ${S.lv}이구나.`);return say('스승','숲에서 몬스터와 싸우거나 친구가 되어 보거라. 어느 쪽이든 경험은 쌓인단다.');}
 await say('스승',S.job==='novice'?'눈빛이 달라졌구나! 이제 네 길을 고를 때다.':'다른 길도 걸어 보고 싶은 게냐? 배운 스킬은 그대로 남으니 마음껏 골라라.');
 const ks=['warrior','mage','rogue'];const i=await choose(ks.map(k=>({label:JOBS[k].name,desc:JOBS[k].desc,off:S.job===k,right:S.job===k?'지금 직업':''})),{x:330,y:150,w:290,under:i=>{box(120,110,190,200);actor(JOBS[ks[i]].img,0,[0,1,2,3][(G.t/10|0)%4],151,142,8);}});
 if(i<0)return say('스승','천천히 생각해 보거라.');
 const first=S.job==='novice',was=skinOf(S);S.skin=was;sfx('power');G.flash=1.2;S.job=ks[i];healAll();await wait(40);
 if(first)S.pts+=2;const nm=JOBS[S.job].name;await say('',`하루는 ${nm}${nm==='전사'||nm==='마법사'?'가':'이'} 되었다!`+(first?'\n전직 선물로 스킬 점수 2점을 받았다!':''));await say('스승',`그런데 옷은 어찌하겠느냐?\n${was==='novice'?'기본 모습':'지금 모습'}을 그대로 둘까, ${nm} 옷으로 갈아입을까?`);await skinPick(was);await say('스승',(S.skin===was?'그래, 그 모습이 너답구나.':'호오, 아주 잘 어울리는구나!')+'\n옷은 메뉴에서 언제든 바꿀 수 있단다.');await say('스승','메뉴(C)의 "스킬"에서 새 스킬을 배우거라. 다른 직업의 스킬과 섞어 써도 된단다!');save();}
// 게임 맨 처음의 전설. 최종 각성(개기월식)의 떡밥이다
const LEGEND=['먼 옛날부터 전해 오는 이야기가 있다.','이 세상 어딘가에는\n아무도 이기지 못한 다섯이 숨어 있다.','그 다섯 모두와 싸우면서\n단 한 번도 상처 입지 않고,','단 한 명도 해치지 않은 자가 나타나면...','달이 스스로 눈을 감고\n그 손에 마지막 칼을 쥐여 주리라.','......물론, 그런 사람은 아직 한 명도 없었다.'];
async function legendScene(){G.fade=1;await layer({t:0,p:0,update(){this.t++;if(hit.no&&this.t>20)return this.close();if(hit.ok&&this.t>24){sfx('move',.7);if(++this.p>=LEGEND.length)return this.close();this.t=0;if(this.p===4)sfx('spirit',.5);}},
  draw(){const p=this.p,a=clamp(this.t/24,0,1),e=p>4?1:p===4?mEase(clamp(this.t/80,0,1)):0,X=320,Y=170;g.fillStyle='#04030c';g.fillRect(0,0,640,480);for(let i=0;i<60;i++){g.globalAlpha=.2+.6*Math.abs(Math.sin(G.t/28+i*1.7));g.fillStyle='#fff';const z=i%6?2:3;g.fillRect((i*137)%640,(i*83)%470,z,z);}g.globalAlpha=1;
   glow(X,Y,170,e?'255,196,60':'255,244,225',.35);g.save();g.beginPath();g.arc(X,Y,76,0,7);g.clip();g.fillStyle='#fff4e0';g.fillRect(X-80,Y-80,160,160);g.fillStyle='rgba(120,90,110,.25)';for(const[x,y,r]of[[-28,-20,14],[20,-36,9],[30,10,16],[-10,30,11]]){g.beginPath();g.arc(X+x,Y+y,r,0,7);g.fill();}if(e>0){g.fillStyle='#07030b';g.beginPath();g.arc(X+(1-e)*154,Y-(1-e)*20,77,0,7);g.fill();}g.restore();if(e>.95){g.strokeStyle='#ffd866';g.lineWidth=4;g.beginPath();g.arc(X,Y,76,0,7);g.stroke();}
   // 달을 둘러싼 다섯 개의 작은 빛
   if(p>0)for(let i=0;i<5;i++){const k=p===1?clamp((this.t-i*9)/16,0,1):1,q=-1.571+(i-2)*.6,x=X+Math.cos(q)*122,y=Y+18+Math.sin(q)*122;if(k<=0)continue;glow(x,y,20*k,ECB[i][0],.8);star(x,y,6*k+Math.sin(G.t/9+i),`rgb(${ECB[i][0]})`);}
   g.globalAlpha=a;LEGEND[p].split('\n').forEach((q,i)=>text(q,320,318+i*36,{align:'center',color:p===4?'#ffe9a8':'#e8e4f8'}));g.globalAlpha=1;if(this.t>50)text('확인: 다음   취소: 건너뛰기',320,440,{small:1,align:'center',color:'#77748a'});}});G.S.flags.legend=1;G.fade=1;}
async function introScene(){const S=G.S;await wait(40);await say('촌장','오, 하루! 큰일이다. 간밤에 별등의 별씨앗이 사라졌단다!');await say('촌장','네가 이 마을에 온 것도 저 별등 아래였지.\n그날 밤처럼 깜깜하구나.');await say('촌장','별등이 꺼지면 숲의 몬스터들도 점점 사나워질 게야. 남은 어른은 나 같은 노인뿐이고...');
 await say('하루','...제가 찾아올게요.');await say('촌장','고맙구나. 혼자 보내서 미안하다. 이 나뭇가지라도... 아니, 대장장이에게 꼭 들르거라.');S.gold+=40;S.mats.jelly=(S.mats.jelly||0)+2;sfx('coin');
 await say('','40골드와 말랑 젤리 2개를 받았다!\n마을 남쪽 대장장이에게 가면 "낡은 검"을 만들 수 있다.');S.flags.intro=1;save();
 await say('스승','잠깐, 하루야! 숲에 가기 전에 도장에 들러 몸부터 풀고 가거라. 싸우는 법을 알려 주마.');const c=await choose([{label:'배운다'},{label:'건너뛴다',desc:'도장 앞 연습 더미에게 언제든 배울 수 있다.'}],{x:170,y:180,w:300,cancel:false});if(c===1)return say('스승','허허, 급하구나. 생각나면 도장 앞 더미를 찾아오거라.');
 await fadeTo(1);P.x=21.5*TS;P.y=8*TS;P.dir=1;P.trail=P.trail.map(()=>[P.x,P.y,1]);await fadeTo(0);await dummyLesson();}
// ── 튜토리얼: 연습 더미 (허수의 동생) ──
async function dummyLesson(){const S=G.S,F=S.flags;await say('스승','이 녀석이 연습 더미다. 옛날 옛적, 산 아래 마을에 있던 더미를 본떠 만들었지.');await say('스승','그 더미는 마을이 비고도 혼자 서서 숫자를 센다더구나. ...뭐, 소문이다. 자, 시작!');
 F.atkHint=F.dodgeHint=0;healAll();const r=await startBattle(['dummy'],{canLose:1});healAll();if(r==='lose'){await say('스승','허허, 처음엔 다 그렇지. 기운 차리고 다시 해 보자꾸나.');save();return;}
 F.tut=who();if(F.tut==='friend'){await say('연습 더미','...방금, 저한테 말 걸어 준 거예요?');await say('연습 더미','우리 형도 누가 말 걸어 주면 좋겠다고 했는데.\n숲 너머 빈 마을에 서 있거든요. 천 년째.');await say('연습 더미','얼마 전에 형 모자가 여기까지 날아왔어요. 마을 남쪽 어디 있을 텐데...');await say('연습 더미','아, 찾아도 씌워 주진 마세요. 모자랑 눈이랑 심장이 다 모이면...\n형, 엄청 세지거든요.');}
 else{await say('스승','허허, 시원하게도 부쉈구나. 더미야 새로 세우면 된다만...');await say('','부러진 막대 안쪽에 작은 글씨가 있다.\n"형, 나 먼저 쉴게. 빈 마을에서 숫자 세고 있을 형에게."');await say('하루','......');}
 await say('스승','숲의 아이들도 저마다 사연이 있단다. 웬만하면 살려 주거라. 살려 줘도 경험치는 그대로니, 손해 볼 것 없지!');await say('스승','자, 남쪽 대장장이에게 가서 무기부터 만들어 보거라.');save();}
async function dummyTalk(){const S=G.S,F=S.flags;if(!F.tut){const c=await choose([{label:'그만두기'},{label:'싸우는 법을 배운다'}],{x:200,y:200,w:280});return c===1?dummyLesson():undefined;}
 if(F.tut==='win')await say('','새로 세운 연습 더미다. 이번 더미는 아무 말이 없다.');else await say('연습 더미',F.scare==='friend'?'형이 웃었대요! 진짜예요? ...형, 백만까지 다 셌구나.':F.scare?'...숫자 세는 소리가 멈췄어요. 형도 이제 쉬나 봐요.':pick(['......백이십, 백이십하나. 형 따라가려면 멀었어요.','밤에 귀를 대 보면 들려요. "구십구만 팔천이백..."','형은 같은 기술을 두 번 보면 외워 버려요. 음식도 뺏어 먹고요.']));
 const c=await choose([{label:'그만두기'},{label:'한 번 더 연습',desc:'연습이라 얻는 것도 잃는 것도 없다.'}],{x:330,y:180,w:290});if(c!==1)return;const j=JSON.stringify(S);healAll();await startBattle(['dummy'],{canLose:1});restore(S,j);save();}
const who=k=>G.lastSpared?'friend':'win';
async function frogScene(){const F=G.S.flags;await say('꿀꺽이','개굴! 멈춰라굴! 이 문은 꿀꺽이 님이 지킨다굴!');await say('꿀꺽이','지나가고 싶으면 나를 이기거나... 나를 아주아주 즐겁게 해야 한다굴!');
 if(await startBattle(['frog'])!=='win')return;F.frog=who();delete M.boss;
 if(F.frog==='friend'){await say('꿀꺽이','개굴개굴! 이렇게 즐거운 건 오랜만이다굴!');M.npcs.push({sheet:'frog',x:33,y:4,big:true,run:()=>G.S.flags.memo==='frog'&&!G.S.flags.ch2end?say('하루','우와, 말하는 개구리다! ...왜 울상이지?'):say('꿀꺽이','개굴! 친구는 언제든 통과다굴!')});paint(M,'block',32,4,2,1);}else await say('꿀꺽이','아야야... 졌다굴. 지나가라굴...');
 await say('꿀꺽이','아 참, 북쪽 잊힌 마을에 이상한 여자애가 있다굴. 별 얘기만 하면 눈이 무섭게 변한다굴. 조심하라굴!');save();}
async function lumiScene(){const F=G.S.flags,S=G.S;P.dir=1;G.shake=6;sfx('magic');bgm('ruins');M.boss.dir=0;await say('???','거기 멈춰!!');await say('하루','...?');await say('???','그 얼굴... 틀림없어. 우리 마을 별등 앞에 서 있던 애!\n네가 별씨앗을 훔친 도둑이지!');
 await say('하루','아니야, 나는...');await say('???','변명은 싸우면서 들을게!');G.flash=1;await wait(20);
 const r=await startBattle(['lumi'],{canLose:1});F.metLumi=r==='win'?who():'lose';
 if(r==='lose'){healAll();S.hp=Math.ceil(S.hp/2);await say('???','이겼다! 자, 별씨앗을 내놔! ...어?');await say('???','주머니에 빵 부스러기랑... "별씨앗을 꼭 찾아올 것" 쪽지...?');await say('???','호, 혹시... 도둑이 아니라... 너도 찾고 있던 거야...?');await say('???','으아아 미안해! 지금 바로 치료해 줄게!');}
 else if(F.metLumi==='friend'){await say('???','...정말이구나. 너희 마을 별등도 꺼진 거야.');await say('???','내 말도 안 듣고 덤볐는데, 끝까지 얘기해 줬네. ...미안해.');}
 else{await say('???','윽... 졌어... 별씨앗은 이제...');await say('하루','나도 찾고 있어. 우리 마을 별씨앗을.');await say('???','뭐...? 그럼 내가 지금 엉뚱한 사람을... 으아아 미안해!');}
 healAll();sfx('heal');await say('루미','나는 루미. 산 너머 마을에서 왔어. 우리 마을 별등도 똑같이 꺼졌거든.');await say('루미','발자국은 북쪽 별지기 유적으로 이어져. 그런데 혼자서는 도저히 못 들어가겠더라.');await say('루미','...근데 이상해. 그날 밤에 본 애, 진짜 너랑 똑같았거든.\n다른 건 하나. 걔는 안 웃었어. 너는 웃네.');await say('하루','...나, 웃고 있어?');await say('루미','응. 아까부터 계속.');await say('하루','같이 가자.');await say('루미','...응! 치유 마법이라면 자신 있어. 이번엔 네 편에서 싸울게!');
 F.lumi=1;delete M.boss;P.trail=P.trail.map(()=>[P.x,P.y,0]);healAll();sfx('power');await say('','루미가 동료가 되었다!\n이제 전투에서 두 사람이 함께 행동한다.');save();}
async function tenguScene(){const F=G.S.flags;await say('붉은날개','천 년 만의 손님이로구나. 나는 바람지기 붉은날개. 별이 지나간 길을 지키는 자다.');await say('루미','별씨앗을 삼킨 커다란 발자국이 이리로 지나갔죠? 저희를 보내 주세요!');await say('붉은날개','그 덩치는 배에서 빛을 뿜으며 울고 있었다. 하지만 너희에게 별을 마주할 자격이 있는지, 내가 보겠다!');
 if(await startBattle(['tengu'])!=='win')return;F.tengu=who();delete M.boss;bgm('temple');
 if(F.tengu==='friend'){await say('붉은날개','...예의도 알고, 바람도 알고, 남의 마음도 아는구나. 좋다, 지나가라.');M.npcs.push({sheet:'tengu',x:16,y:5,big:true,run:()=>say('붉은날개','흥, 또 왔느냐. ...차라도 마시고 가거라.')});paint(M,'block',15,5,2,1);}else await say('붉은날개','크윽... 훌륭하다. 그 힘을 부디 옳은 곳에 쓰거라.');
 await say('붉은날개','명심해라. 별씨앗은 물건이 아니다. 오래 혼자 빛난 별은... 외로움도 깊은 법이지.');save();}
async function bossScene(){const S=G.S;await say('쿵쿵이','크르르... 누구냐... 쿵쿵이는 지금... 엄청 졸리고... 엄청 화났다...',{top:1});await say('루미','저 배 좀 봐! 반짝거려. 정말로 별씨앗을 삼켰나 봐!',{top:1});await say('쿵쿵이','너무 밝아서... 잠을... 못 자겠다고오오!!',{top:1});
 G.shake=10;sfx('impact');await wait(30);if(await startBattle(['boss'])!=='win')return;S.flags.boss=who();bgm(null);
 await say('쿵쿵이',S.flags.boss==='friend'?'너희 덕분에... 마음이 편해졌어... 배도... 끄어어억...!':'끄으윽... 배가... 끄어어억...!');sfx('secret');G.flash=1;await say('','쿵쿵이의 입에서 별씨앗이 튀어나왔다!');await say('쿵쿵이','...어떤 애가 줬어. 삼키면 별이 푹 잘 수 있다고.\n그 애... 주면서 울고 있었어...',{top:1});
 if(S.flags.boss==='friend'){M.npcs=[{sheet:'boss',x:10,y:5,big:true,run:()=>say('쿵쿵이','쿨쿨...')}];paint(M,'block',9,5,2,1);}
 M.boss={id:'shade',x:10,y:8,zone:[3,9,14,3],run:shadeScene,hide:1};await say('루미','해냈어! ...어? 잠깐. 별씨앗이 왜 까맣게...');save();P.y=Math.max(P.y,10*TS);M.boss.hide=0;G.shake=16;sfx('spirit',.6);await wait(50);await shadeScene();}
// ── 1장 히든 보스: 허수 ──
const PARTS={hat:['낡은 밀짚모자','바람에 굴러온 낡은 밀짚모자를 주웠다.\n안쪽에 "허수 거"라고 적혀 있다.'],eye:['까만 단추 눈','까만 단추를 주웠다.\n이상하게 눈이 마주친 기분이 든다.'],heart:['짚 심장','짚을 꼭꼭 뭉친 작은 심장이다.\n...아직 따뜻하다.']};
function part(m,k,x,y){(m.parts=m.parts||[]).push({k,x,y});m.spots.push({x,y,w:1,h:1,part:k,run:()=>partTalk(k)});}
async function partTalk(k){const F=G.S.flags;if(F['p_'+k])return;F['p_'+k]=1;sfx('secret');await say('',PARTS[k][1]);const n=Object.keys(PARTS).filter(q=>F['p_'+q]).length;await say('',n<3?`"${PARTS[k][0]}"을(를) 얻었다. (${n}/3)`.replace('을(를)',k==='hat'?'를':'을'):'이걸로 셋. 어딘가에서 숫자를 세는 소리가 들린다...');save();}
async function scareTalk(){const F=G.S.flags;if(F.scare)return say('','빈 막대만 남아 있다. 이제 숫자 세는 소리는 들리지 않는다.');
 const have=Object.keys(PARTS).filter(k=>F['p_'+k]);
 if(!F.scareSeen||have.length<3){F.scareSeen=1;await say('','십자 모양의 빈 막대다. 수없이 얻어맞은 자국이 있다.\n"구십구만 팔천이백... 구십구만 팔천이백하나..."');await say('','막대에 글씨가 새겨져 있다.\n"모자는 바람 따라 남쪽 마을로,\n눈은 숲이 처음 넓어지는 곳으로,\n심장은 별이 노래하는 곳 옆으로."');if(have.length<3)return say('',`모은 것: ${have.length?have.map(k=>PARTS[k][0]).join(', '):'아직 없다'} (${have.length}/3)`);}
 await say('루미','하루... 이거 끼우면 안 될 것 같은 기분이 드는데. 엄청 세 보여.');const c=await choose([{label:'그만둔다'},{label:'모자와 눈과 심장을 끼운다'}],{x:200,y:200,w:400});if(c!==1)return;
 bgm(null);await say('','심장을 넣고, 단추를 달고, 모자를 씌웠다.');await wait(50);G.shake=12;sfx('impact',.7);G.flash=1;await say('허수','...구십구만 팔천이백둘.');await say('허수','어? 손님? 손님이다! 내일 온다더니 진짜 왔구나!\n오늘이 며칠이야? 아니, 됐어. 중요한 건 그게 아니야.');
 if(F.tut==='friend')await say('허수','아, 너구나! 내 동생한테 말 걸어 준 애. 소문 들었어. ...그래도 안 봐준다?');else if(F.tut==='win')await say('허수','...내 동생 부순 거, 너지? 괜찮아. 연습은 원래 그런 거니까. ...원래, 그런 거니까.');
 await say('허수','난 연습용 허수아비, 허수! 천 년 동안 맞기만 했지. 때리고, 피하고, 때리고, 피하고... 근데 있잖아.');await say('허수','왜 내 턴은 한 번도 안 왔을까?');healAll();sfx('heal');
 if(await startBattle(['scare'])!=='win')return;F.scare=who();F.scareTry=0;const S=G.S;M.spots=M.spots.filter(s=>!(s.x===19&&s.y===23));
 if(F.scare==='friend'){M.objs=M.objs.filter(o=>o.n!=='scarepole');M.npcs.push({sheet:'scare',x:19,y:23,big:true,run:scareChat});paint(M,'block',18,23,2,1);P.y=Math.max(P.y,24*TS);if(!freeAt(P.x,P.y)){P.x=19*TS;P.y=24*TS;}
  await say('허수','...백만. 백만 번째다. 끝까지 같이 세어 준 건 너희가 처음이야.');await say('허수','이거 줄게. 천 년을 맞아도 안 찢어진 옷이야. 나는... 이제 좀 쉬어도 될 것 같거든.');gain('coat');if(!worn('coat'))S.acc[S.acc.length-1]='coat';healAll();sfx('secret');await say('','"허수의 누더기"를 얻었다!\n모두의 방어 +14, 체력 +20%, 맞은 뒤 무적 시간이 길어진다.\n(메뉴의 "장신구"에서 바꿔 끼울 수 있다.)');await say('허수','참, 너랑 똑같이 생긴 애가 예전에도 왔었는데... 걔는 한 번도 안 웃더라. 아는 사이야?');await say('하루','...?');}
 else{M.spots.push({x:19,y:23,w:1,h:1,run:scareTalk});await say('허수','와... 졌다. 진짜로 졌다. 이게 연습이 아니라 진짜 싸움이구나.');await say('허수','있지, 나 마지막엔 꽤 멋있었지? 그럼 됐어. 이제... 내일은 안 기다려도 되겠다.');await wait(30);S.weps.push({id:'dummy',q:100,enh:0});sfx('secret');await say('','지푸라기가 바람에 흩어지고, 목검 한 자루가 남았다.\n"천 년 목검"을 얻었다! (품질 100%)');await say('루미','...끝까지 웃고 있었어. 저 허수아비.');}
 bgm('ruins');save();}
async function scareChat(){await say('허수',pick(['백만하나... 아, 미안. 버릇이라서.','오늘은 연습 쉬는 날! 천 년 만의 첫 휴가야.','같은 기술만 쓰면 다 외워 버린다? 이것저것 섞어 써!','빵 냄새 나는데? 내 앞에서 꺼내면 내 거야!','그 옷 잘 어울린다! 나보다는 덜 어울리지만.']));
 const c=await choose([{label:'그만두기'},{label:'한 판 더!',desc:'연습 시합. 이기면 경험치를 얻고, 져도 잃는 것이 없다.'}],{x:330,y:150,w:290});if(c!==1)return;await say('허수','진짜? 그 옷 입은 너라면 봐줄 필요 없겠다! 진심으로 간다!');
 const r=await rematch('scare');await say('허수',r==='win'?'으아, 졌다! 근데 왜 이렇게 신나지?':'히히, 내 턴이 좀 셌지? 또 하자!');}
async function shadeScene(){const S=G.S,F=S.flags;await say('별그림자','...재워... 준다고 했잖아... 왜... 또 깨웠어...');await say('별그림자','...왜... 아무도... 묻지 않았어...');await say('별그림자','매일 밤 빛났는데... 아무도... 나를 올려다보지 않았어...!');await say('루미','하루... 저건 별씨앗의 외로움이야. 산 너머 별등도, 이것 때문에...!');await say('하루','...가자. 마지막이야.');healAll();sfx('heal');
 if(await startBattle(['shade'])!=='win')return;F.shade=who();delete M.boss;bgm('forest');G.flash=1.2;
 if(F.shade==='friend'){await say('별그림자','...따뜻해... 나를... 불러 줬어...');await say('별그림자','이제... 다시... 빛나도 될까...?');await say('하루','응. 매일 올려다볼게.');}else{await say('별그림자','...아... 어둠이... 걷혀...');await say('루미','그림자가 사라졌어. 별씨앗이 다시 맑아졌어.');}
 sfx('secret');await say('','맑게 빛나는 별씨앗을 되찾았다!\n별조각도 하나 손에 남았다.');await say('루미','마을로 돌아가자, 하루. 석상을 만지면 금방 갈 수 있어!');save();}
async function endingScene(){const S=G.S;await say('촌장','오오, 그건...! 별씨앗이구나!');await say('하루','제자리에 돌려놓을게요.');await say('','별씨앗을 등에 넣으려는데, 겉면에 접힌 자국이 보인다.');await paper('"내일은 누가 말 걸어 주면 좋겠다."','종이처럼 접힌 별. 안쪽에 누가 연필로 적어 두었다.');await say('루미','글씨다! 별에 누가 이런 걸 썼지?');await say('하루','......내 글씨랑, 똑같아.');await fadeTo(1,30);S.flags.ending=1;bgm('ending');G.flash=1;sfx('secret');await fadeTo(0,40);
 await say('','별등에 다시 불이 켜졌다.\n마을에 따뜻한 빛이 가득 찬다.');await say('루미',['frog','tengu','boss','shade'].filter(k=>S.flags[k]==='friend').length>=3?'봐, 다들 저 빛을 보고 있어. 꿀꺽이도, 붉은날개도, 쿵쿵이도... 이제 별은 외롭지 않을 거야.':S.flags.shade==='friend'?'별씨앗이 웃는 것 같지 않아? 이제 외롭지 않을 거야.':'빛은 돌아왔는데... 다음엔 조금 더 얘기를 들어 줄 수 있을까?');
 await say('루미','우리 마을 별등도 저 빛을 보고 다시 켜졌대! 참, 처음에 도둑이라고 한 거... 아직도 미안해.');save();await layer({t:0,update(){this.t++;if(this.t>90&&hit.ok)this.close();},draw(){g.fillStyle=`rgba(8,6,20,${Math.min(.9,this.t/60)})`;g.fillRect(0,0,640,480);if(this.t<50)return;star(320,120+Math.sin(G.t/25)*6,40,'#ffe27a');text('별씨앗 이야기',320,190,{align:'center',size:48,color:'#ffe27a'});text('1장 끝',320,254,{align:'center'});text(`싸워 이긴 몬스터 ${S.kills}   친구가 된 몬스터 ${S.friends}`,320,310,{align:'center',small:1});text('서쪽 고갯길에서 2장이 시작됩니다!',320,344,{align:'center',small:1});if(this.t>90)text('확인 키를 누르면 계속 돌아다닐 수 있어요',320,410,{align:'center',small:1,color:'#a9a6c4'});}});await fadeTo(1,30);await interlude(1);await fadeTo(0,30);bgm('village');}
