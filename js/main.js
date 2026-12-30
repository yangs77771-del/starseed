'use strict';
let KEY='starseed_save_v2';
const newState=()=>({lv:1,exp:0,pts:1,gold:20,job:'novice',hp:50,lhp:44,dhp:70,ranks:{bash:1},slots:['bash'],items:{bread:3},gear:{},acc:[],weps:[{id:'stick',q:50,enh:0}],wep:0,mats:{},books:{},luck:{},uses:{},moon:0,nh:{},flags:{},map:'village',px:12,py:12,kills:0,friends:0});
const fixAcc=s=>{if(!s.acc)s.acc=['coat','charm','brooch','cloak'].filter(k=>(s.gear||{})[k]).slice(0,ACC_SLOTS);if(s.moon==null)s.moon=((s.uses||{}).thousand||0)>=AWAKEN_USES?1:0;return s;}; // 예전 저장에는 칸이 없다
function save(){const S=G.S;S.px=Math.round(P.x/TS);S.py=Math.round(P.y/TS);S.at=Date.now();const j=JSON.stringify(S);try{localStorage.setItem(KEY,j);}catch(e){}if(FILES)fetch('save/'+(KEYS.indexOf(KEY)+1),{method:'PUT',headers:{'Content-Type':'application/json'},body:j}).catch(()=>{});}
// 브라우저 저장이 지워져도 괜찮게, 이 컴퓨터의 게임 서버에 파일로도 저장한다 (검사용 주소 127.0.0.1은 제외)
const FILES=location.hostname==='localhost';
async function pullSaves(){if(!FILES)return;for(let i=0;i<3;i++)try{const f=await(await fetch('save/'+(i+1))).json(),l=JSON.parse(localStorage.getItem(KEYS[i])||'null');if(f&&f.lv&&(!l||(f.at||0)>(l.at||0)))localStorage.setItem(KEYS[i],JSON.stringify(f));
  // 서버가 꺼진 동안 한 저장이 더 새로우면 파일에도 남긴다
  else if(l&&l.lv&&(!f||(l.at||0)>(f.at||0)))await fetch('save/'+(i+1),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(l)});}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.lv?Object.assign(newState(),fixAcc(s)):null;}catch(e){return null;}}
const SCENES={title:[()=>{},titleDraw],world:[worldUpdate,worldDraw],battle:[battleUpdate,battleDraw]};
function setScene(n){G.scene=n;[sceneUpdate,sceneDraw]=SCENES[n];}
function titleDraw(){const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#0b0a2a');q.addColorStop(1,'#3a2a5c');g.fillStyle=q;g.fillRect(0,0,640,480);
 for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.3+.3*Math.sin(G.t/30+i*1.7)})`;const s=i%7?2:4;g.fillRect((i*137+G.t*.05*(1+i%3))%640|0,(i*71)%330,s,s);}
 glow(320,100,120+Math.sin(G.t/30)*10,'255,226,120',.45);star(320,100+Math.sin(G.t/30)*5,38,'#ffe27a');
 g.fillStyle='#120e26';g.fillRect(0,400,640,80);for(let i=-1;i<15;i++){const h=(i*53%40+40)%40;g.fillStyle='#1a1534';g.beginPath();g.moveTo(i*48-10,404);g.lineTo(i*48+28,330+h);g.lineTo(i*48+66,404);g.fill();}
 actor('hero',3,(G.t/9|0)%4,250,370,4);actor('slime',2,(G.t/9|0)%4,400,372,4);
 text('별씨앗 이야기',320,160,{align:'center',size:48,color:'#ffe9b0'});drawOnline();}
// 저장 칸은 세 개. 1번 칸은 예전부터 쓰던 저장이다
const KEYS=['starseed_save_v2','starseed_save_v2_2','starseed_save_v2_3'],PLACE={school:'어느 비 오는 학교',village:'별마루 마을',forest:'달그림자 숲',ruins:'잊힌 마을',temple:'별지기 유적',lair:'쿵쿵이의 공터',pass:'안개 고갯길',moon:'달무리 마을',market:'그믐 야시장',vault:'기억 창고',loft:'등불 마루',under:'물 아래 마을',coast:'등대 가는 길',tower:'아빠의 등대',ferry:'안개 나루',sunny:'늘맑음 마을',studio:'없던 일 사진관',lake:'거울 호수',deep:'호수 바닥',oldroad:'눈 내리는 옛길',snowtown:'눈꽃 마을',icecave:'고드름 동굴',palace:'눈의 궁전',clock4:'멈춘 시계탑',starfield:'별밭',firstlake:'처음의 호수'};
// 2장부터 시작: 1장을 마친 레벨 14
async function ch2State(){const js=['warrior','mage','rogue'],i=await choose(js.map(k=>({label:JOBS[k].name,desc:JOBS[k].desc})),{x:190,y:236,w:260});if(i<0)return null;const j=js[i],W={warrior:'big',mage:'book',rogue:'katana'}[j],K={warrior:['bash','aid','quake','wall','rage'],mage:['aid','fire','ice','storm','meteor'],rogue:['bash','aid','flurry','shadow','thousand']}[j];
 return Object.assign(newState(),{lv:14,job:j,pts:8,gold:900,ranks:Object.fromEntries([['bash',1],...K.map(k=>[k,1])]),slots:K,items:{bread:5,stew:5,candy:3,ward:4,feather:2},gear:{cloak:1,charm:1},acc:['cloak','charm'],weps:[{id:'stick',q:50,enh:0},{id:'sword',q:60,enh:2},{id:W,q:75,enh:5}],wep:2,hp:999,lhp:999,flags:{intro:1,crafted:1,smith2:1,atkHint:1,dodgeHint:1,frog:'friend',metLumi:'friend',lumi:1,stone1:1,stone2:1,stone3:1,gate:1,tengu:'friend',boss:'friend',shade:'friend',tut:'friend',ending:1,w_village:1}});}
// ── 저장 옮기기: 저장을 짧은 글자로 바꿔 다른 기기에서 붙여 넣는다 ──
const squash=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
async function packSave(s){const b=await squash(JSON.stringify(s),new CompressionStream('deflate-raw'));return'별씨앗1.'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');}
async function unpackSave(t){try{const m=/별씨앗1\.([\w-]+)/.exec(t.replace(/\s/g,''));const s=JSON.parse(new TextDecoder().decode(await squash(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));return s&&s.lv>=1&&s.lv<=MAX_LV&&MAPS[s.map]&&JOBS[s.job]&&Array.isArray(s.weps)&&s.weps.length&&s.weps.every(w=>WEAPONS[w.id])&&s.flags?s:null;}catch(e){return null;}}
function codeBox(msg,val,btns){return new Promise(done=>{const d=document.createElement('div');d.id='code';d.innerHTML='<div><p></p><textarea spellcheck="false"></textarea><br></div>';const q=d.firstChild,p=q.querySelector('p'),t=q.querySelector('textarea');p.textContent=msg;t.value=val||'';t.readOnly=!!val;for(const k of['keydown','keyup'])d.addEventListener(k,e=>e.stopPropagation());
 const end=v=>{d.remove();cv.focus();done(v);};for(const [n,f] of btns){const b=document.createElement('button');b.textContent=n;b.onclick=()=>f(t,p,end);q.append(b);}document.body.append(d);if(!val)t.focus();});}
const giveCode=async(s,n)=>codeBox(`${n+1}번 저장 (레벨 ${s.lv})을 옮기는 코드예요.\n복사해서 다른 기기로 보낸 뒤, 거기서 빈 칸의 "저장 받기"에 붙여 넣으세요.`,await packSave(s),[['복사',async(t,p)=>{t.select();let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true;}catch(e){ok=document.execCommand('copy');}p.textContent=ok?'복사했어요! 나에게 보내는 메시지 같은 곳에 붙여 넣으세요.':'글자를 길게 눌러 직접 복사해 주세요.';}],['닫기',(t,p,end)=>end()]]);
const takeCode=n=>codeBox(`다른 기기에서 만든 저장 코드를 붙여 넣으세요.\n${n+1}번 칸에 들어갑니다.`,'',[['넣기',async(t,p,end)=>{const s=await unpackSave(t.value);if(!s){p.textContent='코드가 맞지 않아요. 처음부터 끝까지 다 복사했는지 봐 주세요.';return;}s.at=Date.now();const j=JSON.stringify(s);localStorage.setItem(KEYS[n],j);if(FILES)await fetch('save/'+(n+1),{method:'PUT',headers:{'Content-Type':'application/json'},body:j}).catch(()=>{});sfx('secret');end(1);}],['닫기',(t,p,end)=>end()]]);
async function titleLoop(){bgm('title');let last=0;try{last=+localStorage.getItem('starseed_slot')||0;}catch(e){}const sv=KEYS.map(k=>{KEY=k;return loadSave();});
 const n=await choose(sv.map((s,i)=>({label:s?`${i+1}번  레벨 ${s.lv}`:`${i+1}번  새로 시작`,right:s?PLACE[s.map]:'빈 칸',color:s?null:'#b9b5d8'})),{x:120,y:236,w:400,cancel:false,start:last});KEY=KEYS[n];let S=sv[n];
 if(S){const c=await choose([{label:'이어하기'},{label:'지우고 새로 시작'},{label:'저장 옮기기'},{label:'뒤로'}],{x:190,y:236,w:260});if(c===2){await giveCode(S,n);return titleLoop();}if(c===1){const d=await choose([{label:'취소'},{label:`${n+1}번을 정말 지운다`}],{x:170,y:236,w:300});if(d!==1)return titleLoop();S=null;}else if(c!==0)return titleLoop();}
 if(!S){const c=await choose([{label:'1장부터'},{label:'2장부터',right:'레벨 14'},{label:'저장 받기'},{label:'뒤로'}],{x:190,y:236,w:260});if(c===2){await takeCode(n);return titleLoop();}if(c!==0&&c!==1)return titleLoop();S=c?await ch2State():newState();if(!S)return titleLoop();}
 try{localStorage.setItem('starseed_slot',n);}catch(e){}
 await script(async()=>{await fadeTo(1);G.S=S;healClamp();let x=S.px,y=S.py;setScene('world');enterMap(S.map,x,y,0);if(!freeAt(P.x,P.y)){S.flags.solo?enterMap('under',16,19,0):enterMap('village',12,12,0);}
  if(!S.flags.intro){enterMap('school',9,6,1);await fadeTo(0,50);await schoolStart();return;}await fadeTo(0);});}
loadAll().then(async()=>{makeMiru();await pullSaves();try{const v=parseFloat(localStorage.getItem('starseed_vol'));if(!isNaN(v))G.vol=v;}catch(e){}setScene('title');titleLoop();requestAnimationFrame(loop);})
 .catch(e=>{g.fillStyle='#fff';g.font='20px sans-serif';g.fillText('불러오기 실패: '+e.message,20,40);});
// 테스트용: 멈춘 채로 원하는 만큼 빨리 돌리기
G.step=async(n=1)=>{for(let i=0;i<n;i++){tick();await null;await null;await null;await null;}};
