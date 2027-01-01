'use strict';
// ───── 온라인 방 ───── 같은 코드를 넣은 사람끼리 서로의 모습이 보이고, 말하고, 물건을 주고, 가위바위보를 한다.
// 접속자 수와 같은 공개 중계 서버를 쓰지만, 방 안의 내용은 코드로 만든 열쇠로 잠가서 보낸다. 코드를 모르면 못 읽고 못 끼어든다
// 보내는 것: 별명, 레벨, 게임 속 장소와 모습, 직접 쓴 말. 저장 내용은 보내지 않는다. 받은 것은 전부 검사하고 쓴다
const ROOM_ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',ROOM_LEN=6,ROOM_MAX=12,ROOM_BEAT=3000,ROOM_GONE=10000,CHAT_MAX=40;
const PALLOOK=['hero','warrior','mage','rogue','lumi'],EMOTES=['안녕!','ㅋㅋㅋ','좋아!','고마워!','따라와!','도와줘!','미안!','헉!'],RPS=['가위','바위','보'];
const roomClean=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,ROOM_LEN),roomNew=()=>Array.from(crypto.getRandomValues(new Uint8Array(ROOM_LEN)),b=>ROOM_ABC[b%ROOM_ABC.length]).join('');
G.room={code:'',pals:new Map(),feed:[],inbox:[],mute:new Set(),mine:null,wait:null};
{const R=G.room,te=new TextEncoder(),td=new TextDecoder(),KEEP='starseed_room';let key=null,seq=0,out=Promise.resolve(),inn=Promise.resolve(),waiting=0,lastP='',lastAt=0,joinNo=0;
 const int=(v,a,b)=>Number.isFinite(v)?clamp(Math.round(v),a,b):a;
 R.can=()=>!!G.net.join&&!!(crypto&&crypto.subtle);
 // 코드 하나로 방 이름과 열쇠를 만든다. 일부러 오래 걸리게 해서 코드를 마구 찍어 보기 어렵게 한다
 const derive=async code=>{const k=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('starseed-room-v1'),iterations:150000},k,384));
  return{topic:'starseed-rpg/7c1e94/room/'+Array.from(b.slice(32),v=>v.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])};};
 R.send=o=>{const K=key;if(!K)return Promise.resolve(false);const q={...o,f:G.net.id,n:seq=Math.max(seq+1,Date.now())};return out=out.then(async()=>{if(K!==key)return false;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},K,te.encode(JSON.stringify(q))));return G.net.room([...iv,...c]);}).catch(()=>false);};
 const get=bytes=>{const K=key;if(!K||waiting>60||bytes.length<29||bytes.length>1500)return;waiting++;inn=inn.then(async()=>{try{const u=new Uint8Array(bytes),q=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},K,u.slice(12))));if(K===key)R.heard(q);}catch(e){}finally{waiting--;}});};
 R.join=async code=>{code=roomClean(code);if(code.length!==ROOM_LEN)return false;R.leave();const no=++joinNo,d=await derive(code);if(no!==joinNo)return false;key=d.key;R.code=code;lastP='';G.net.join(d.topic,get);try{sessionStorage.setItem(KEEP,code);}catch(e){}beat(1);return true;};
 R.leave=()=>{joinNo++;if(!key)return;const end=()=>{if(R.code)return;G.net.part();};R.send({t:'x'}).then(end);R.code='';const k=key;setTimeout(()=>{if(key===k){key=null;}},400);R.pals.clear();R.feed=[];R.inbox=[];if(R.wait)R.wait.v={bye:1};try{sessionStorage.removeItem(KEEP);}catch(e){}};
 // 내 모습. 걸을 때는 1초에 여섯 번, 가만히 있으면 3초에 한 번
 const me=()=>{const S=G.S,play=S&&M&&G.scene!=='title'&&G.scene!=='boot';return{t:'p',k:nick(),l:play?S.lv:0,m:play?M.id:'',x:play?Math.round(P.x):0,y:play?Math.round(P.y):0,d:P.dir|0,w:play&&P.moving?1:0,s:play?imgOf(crew()[0]):'hero',g:guildPack(),b:!play?'t':G.scene==='battle'?'b':G.busy||G.layers.length||G.say.box?'z':'w'};};
 const beat=f=>{if(!R.code)return;const o=me(),j=JSON.stringify(o),now=Date.now();if(!f&&j===lastP&&now-lastAt<ROOM_BEAT)return;lastP=j;lastAt=now;R.send(o);};
 setInterval(()=>{beat();const now=Date.now();for(const[k,q]of R.pals)if(now-q.at>ROOM_GONE)gone(k,q);},160);
 const line=(name,s,c)=>{R.feed.push({name,s,c,t:0});if(R.feed.length>4)R.feed.shift();};
 const gone=(k,q)=>{R.pals.delete(k);line('',q.name+' 님이 나갔어요','#b9b5d8');if(R.wait&&R.wait.from===k)R.wait.v={bye:1};};
 R.heard=q=>{if(!q||typeof q!=='object'||!/^[a-z0-9]{8}$/.test(q.f)||q.f===G.net.id||!Number.isSafeInteger(q.n))return;let p=R.pals.get(q.f);const now=Date.now();
  if(p&&q.n<=p.n||!p&&Math.abs(now-q.n)>36e5)return; // 예전에 오간 말을 누가 다시 틀어도 안 먹힌다
  if(q.t==='x'){if(p)gone(q.f,p);return;}
  if(q.t==='p'){const m=typeof q.m==='string'&&Object.hasOwn(MAPS,q.m)?q.m:'',name=nickClean(typeof q.k==='string'?q.k:'')||'?',x=int(q.x,0,9999),y=int(q.y,0,9999);if(!p){if(R.pals.size>=ROOM_MAX)return;p={id:q.f,x,y,step:0,c0:0,cn:0};R.pals.set(q.f,p);line('',name+' 님이 들어왔어요!','#a6e3a1');sfx('coin');lastAt=0;}
   if(p.map!==m||Math.hypot(p.x-x,p.y-y)>170){p.x=x;p.y=y;}Object.assign(p,{n:q.n,at:now,name,guild:guildRead(q.g),lv:int(q.l,0,99),map:m,tx:x,ty:y,dir:int(q.d,0,3),mv:q.w===1,img:PALLOOK.includes(q.s)?q.s:'hero',st:/^[tbzw]$/.test(q.b)?q.b:'w'});return;}
  if(!p)return;p.n=q.n;p.at=now;if(R.mute.has(p.id))return;
  if(now-p.c0>4000){p.c0=now;p.cn=0;}if(++p.cn>12)return;
  if(q.t==='e'&&EMOTES[q.i]){p.say=EMOTES[q.i];p.sayT=170;p.emo=1;sfx('talk',1.3);return;}
  if(q.t==='c'){const s=sayClean(q.s,CHAT_MAX);if(!s)return;p.say=s;p.sayT=200+s.length*6;p.emo=0;line(p.name,s,'#9fe0ff');sfx('talk',1.2);return;}
  if(typeof q.t==='string'&&q.t[0]==='w'){if(/^[a-z0-9]{8}$/.test(q.id))warHeard(q,p);return;}
  if(q.to!==G.net.id||!/^[a-z0-9]{8}$/.test(q.id))return;
  if(q.t==='g'||q.t==='r'||q.t==='gi'){if(R.inbox.length<5&&!R.inbox.some(a=>a.from===p.id))R.inbox.push({...q,from:p.id,at:now});return;}
  const w=R.wait,v={a:int(q.a,-1,99)};if(w&&w.id===q.id&&w.from===p.id&&w.t===q.t){if(!w.v)w.v=v;}else if(q.t==='rc')R.early={key:p.id+q.id,v};}; // 상대가 먼저 골랐으면 적어 둔다
 // 상대의 대답을 기다린다. 그동안 취소할 수 있다
 R.ask=(from,id,t,msg,sec,quiet)=>{const w=R.wait={from,id,t,v:R.early&&t==='rc'&&R.early.key===from+id?R.early.v:null},end=Date.now()+sec*1000;return layer({noTap:1,update(){const late=Date.now()>end;if(w.v||late||hit.no&&!quiet){if(R.wait===w)R.wait=null;this.close(w.v||(late?{late:1}:{stop:1}));}},draw(){box(150,190,340,96);text(msg,320,208,{align:'center'});text('.'.repeat(1+(G.t/20|0)%3)+(quiet?'':'  (취소: X 키)'),320,246,{small:1,align:'center',color:'#b9b5d8'});}});};
 let back='';try{back=roomClean(sessionStorage.getItem(KEEP));}catch(e){}if(back&&R.can())setTimeout(()=>R.join(back),300);}
// ── 그리기 ── 세계 그림에 끼워 넣을 사람들 (js/world.js가 부른다)
const palsHere=()=>M&&G.S?[...G.room.pals.values()].filter(p=>p.map===M.id&&!G.room.mute.has(p.id)):[];
G.room.actors=(L,cx,cy,shadow)=>{for(const p of palsHere())L.push([p.y+TS-.5,()=>{shadow(p.x,p.y);actor(p.img,p.dir,p.mv||p.go?(p.step/14|0)%4:0,p.x-cx,p.y-cy,Z,p.st==='t'||p.st==='b'?{alpha:.55}:{});}]);};
function bubble(s,x,y,c){const ls=wrap(s,190,1).slice(0,3);g.font='20px G9';const w=Math.max(...ls.map(l=>g.measureText(l).width))+22,h=ls.length*22+12,X=clamp(x-w/2,4,636-w),Y=Math.max(4,y-h);g.fillStyle='#07060d';g.fillRect(X-3,Y-3,w+6,h+6);g.fillStyle=c;g.fillRect(X,Y,w,h);g.beginPath();g.moveTo(x-7,Y+h);g.lineTo(x+7,Y+h);g.lineTo(x,Y+h+9);g.fill();ls.forEach((l,i)=>text(l,X+w/2,Y+7+i*22,{small:1,align:'center',color:'#1a1730',shadow:0}));}
G.room.names=(cx,cy)=>{const R=G.room;if(!R.code)return;for(const p of palsHere()){const x=p.x+24-cx,y=p.y-cy;if(x<-60||x>700||y<-40||y>540)continue;text((p.st==='b'?'전투 중 · ':p.st==='t'?'첫 화면 · ':'')+p.name,x,y-22,{small:1,align:'center',color:'#9fe0ff'});if(p.guild)text(guildTag(p.guild),x,y-44,{small:1,align:'center',color:GCOL[p.guild.c][1]});if(p.sayT>0)bubble(p.say,x,y-(p.guild?56:34),p.emo?'#ffe9a8':'#fff');}
 if(R.mine&&R.mine.t>0)bubble(R.mine.s,P.x+24-cx,P.y-cy-12,R.mine.emo?'#ffe9a8':'#fff');
 if(!G.layers.length)R.feed.forEach((q,i)=>{const y=452-(R.feed.length-1-i)*24;const s=(q.name?q.name+': ':'')+q.s,a=clamp((420-q.t)/40,0,1);g.font='20px G9';g.globalAlpha=a*.62;g.fillStyle='#07060d';g.fillRect(6,y-2,g.measureText(s).width+18,24);g.globalAlpha=a;text(s,14,y,{small:1,color:q.c});g.globalAlpha=1;});};
{const tick0=tick;tick=function(){tick0();const R=G.room;if(!R.code)return;
  for(const p of R.pals.values()){if(p.sayT>0)p.sayT--;const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),s=Math.min(d,Math.max(3.1,d*.16));p.go=d>1;if(d>.5){p.x+=dx/d*s;p.y+=dy/d*s;p.step+=s;}}
  if(R.mine&&--R.mine.t<=0)R.mine=null;for(const q of R.feed)q.t++;R.feed=R.feed.filter(q=>q.t<420);
  if(R.inbox.length&&G.scene==='world'&&!G.busy&&!G.layers.length&&!G.say.box&&M)script(roomInbox);};}
// ── 말하기와 이모티콘 ──
function roomMine(s,emo){G.room.mine={s,emo,t:emo?170:200+s.length*6};}
function roomSay(){sayBox('방 친구들에게 할 말을 써 보세요.\n진짜 이름이나 전화번호, 학교는 쓰지 마세요!',CHAT_MAX,[['말하기',async s=>{s=sayClean(s,CHAT_MAX);if(!s)throw Error('할 말을 써 주세요.');if(!await G.room.send({t:'c',s}))throw Error('연결이 끊겼어요. 잠시 뒤에 다시 해 주세요.');roomMine(s,0);G.room.feed.push({name:'나',s,c:'#ffd866',t:0});if(G.room.feed.length>4)G.room.feed.shift();}]]);}
async function roomEmote(){const i=await choose(EMOTES,{x:200,y:90,w:240});if(i<0)return;roomMine(EMOTES[i],1);sfx('ok');G.room.send({t:'e',i});}
// ── 친구에게 말 걸기 ──
G.room.near=()=>{const[vx,vy]=DV[P.dir],x=P.x+vx*40,y=P.y+vy*40;return palsHere().filter(p=>Math.hypot(p.x-x,p.y-y)<46).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];};
async function palMenu(p){const R=G.room,ok=()=>R.pals.has(p.id),i=await choose([{label:'이모티콘'},{label:'말하기'},{label:'물건 주기'},{label:'가위바위보'},{label:R.mute.has(p.id)?'다시 보기':'안 보이게 하기',color:'#b9b5d8'},...(guildOf()&&!(p.guild&&p.guild.id===guildOf().id)?[{label:'길드에 초대',color:GCOL[guildOf().c][1]}]:[])],{x:200,y:110,w:250,under:()=>{box(200,40,250,62);text(`${p.name} · 레벨 ${p.lv}`,325,60,{small:1,align:'center',color:'#9fe0ff'});}});
 if(i<0)return;if(i===0)return roomEmote();if(i===1)return roomSay();if(i===4){R.mute.has(p.id)?R.mute.delete(p.id):R.mute.add(p.id);return;}
 if(!ok())return say('',p.name+' 님이 방금 나갔다.');if(p.st==='b')return say('',p.name+' 님은 지금 싸우는 중이다. 끝나면 다시 걸어 보자.');if(p.st==='t')return say('',p.name+' 님은 지금 첫 화면에 있다.');
 return i===5?palInvite(p):i===2?palGive(p):palRps(p);}
const palWhy=(r,p)=>r.late?p.name+' 님이 대답이 없다.':r.bye?p.name+' 님이 나갔다.':'그만뒀다.';
async function palGive(p){const S=G.S,ks=Object.keys(ITEMS).filter(k=>S.items[k]>0);if(!ks.length)return say('','가방에 줄 만한 것이 없다.');
 const i=await choose(ks.map(k=>({label:ITEMS[k].name,right:'x'+S.items[k],desc:ITEMS[k].desc})),{x:130,y:40,w:380});if(i<0)return;const k=ks[i],h=S.items[k],ns=[...new Set([1,Math.min(5,h),h])].filter(n=>n<=99),j=ns.length<2?0:await choose(ns.map(n=>n+'개'),{x:240,y:140,w:160});if(j<0)return;
 const n=ns[j],id=giftId();if(!await G.room.send({t:'g',to:p.id,id,k,c:n}))return say('','연결이 끊겼다. 잠시 뒤에 다시 해 보자.');
 const r=await G.room.ask(p.id,id,'ga','대답 기다리는 중',40,1);if(r.a==null)return say('',palWhy(r,p));if(r.a<1)return say('',p.name+(r.a<0?' 님은 더 못 들고 다닌다고 한다.':' 님이 괜찮다고 한다.'));
 const q=Math.min(r.a,n,S.items[k]||0);S.items[k]-=q;save();sfx('coin');await say('',`${p.name} 님에게 ${ITEMS[k].name} ${q}개를 주었다!`);}
async function palRps(p){const id=giftId();if(!await G.room.send({t:'r',to:p.id,id}))return say('','연결이 끊겼다. 잠시 뒤에 다시 해 보자.');const r=await G.room.ask(p.id,id,'ra','대답 기다리는 중',40);if(r.a==null)return say('',palWhy(r,p));if(r.a<1)return say('',p.name+' 님이 다음에 하자고 한다.');return rpsGame(p,id);}
// 둘 다 고른 뒤에 한꺼번에 보여 준다. 비기면 다시
async function rpsGame(p,id){for(let round=0;round<9;round++){const rid=id.slice(0,7)+round,w=G.room.ask(p.id,rid,'rc','상대가 고르는 중',45,1),L=G.layers[G.layers.length-1];L.draw=(d=>function(){if(G.layers[G.layers.length-1]===L)d.call(L);})(L.draw);
  let i=await choose(RPS,{x:230,y:150,w:180,cancel:false,under:()=>{box(150,80,340,60);text('안 내면 진다! 가위바위보!',320,98,{align:'center',color:'#ffd866'});}});
  await G.room.send({t:'rc',to:p.id,id:rid,a:i});const r=await w;if(r.a==null||!RPS[r.a])return say('',palWhy(r,p));const o=r.a,win=(i-o+3)%3;sfx('power');
  await layer({noTap:1,t:0,update(){if(++this.t===40)sfx(win===1?'win':win?'fail':'move');if(this.t>120)this.close();},draw(){box(90,120,460,190);const a=this.t<40;text('나',200,140,{align:'center',color:'#ffd866'});text(p.name,440,140,{align:'center',color:'#9fe0ff'});for(const[x,v]of[[200,i],[440,o]])text(a?RPS[(this.t/4|0)%3]:RPS[v],x,186,{align:'center',size:48});if(!a)text(win===1?'이겼다!':win?'졌다...':'비겼다! 한 번 더!',320,266,{align:'center',color:win===1?'#ffe27a':'#fff'});}});
  if(win){roomMine(win===1?'이겼다!':'졌다...',1);return;}}}
// ── 친구가 건 것 받기 ──
async function roomInbox(){const R=G.room,q=R.inbox.shift(),p=R.pals.get(q.from),S=G.S;if(!p||Date.now()-q.at>30000)return;const yes=async(m)=>{sfx('secret');await say('',m);return(await choose([{label:'좋아!'},{label:'다음에'}],{x:400,y:200,w:200}))===0;};
 if(q.t==='gi')return guildAsk(p,q,yes);if(q.t==='wo')return warAsk(p,q,yes);
 if(q.t==='g'){const it=typeof q.k==='string'&&Object.hasOwn(ITEMS,q.k)&&ITEMS[q.k],n=Number.isInteger(q.c)?clamp(q.c,0,99):0;if(!it||!n)return;const room=it.max?Math.max(0,it.max-(S.items[q.k]||0)):99,m=Math.min(n,room);
  if(!m){R.send({t:'ga',to:q.from,id:q.id,a:-1});return say('',`${p.name} 님이 ${it.name}을(를) 주려고 했지만, 이미 ${it.max}개나 있다.`);}
  const ok=await yes(`${p.name} 님이 ${it.name} ${m}개를 내밀었다! 받을까?`);if(ok&&Date.now()-q.at>36000)return say('','너무 늦었다. 다시 달라고 해 보자.');if(!await R.send({t:'ga',to:q.from,id:q.id,a:ok?m:0})||!ok)return;S.items[q.k]=(S.items[q.k]||0)+m;save();sfx('coin');return say('',`${it.name} ${m}개를 받았다!`);}
 const ok=await yes(p.name+' 님이 가위바위보를 하자고 한다!');if(ok&&Date.now()-q.at>36000)return say('','너무 늦었다. 이번엔 내가 걸어 보자.');if(!await R.send({t:'ra',to:q.from,id:q.id,a:ok?1:0})||!ok)return;return rpsGame(p,q.id);}
// ── 방 메뉴 ──
async function roomType(){const v=await codeBox(`친구에게 받은 방 코드를 넣으세요. (${ROOM_LEN}글자)`,'',[['들어가기',(t,p,end)=>{const c=roomClean(t.value);if(c.length!==ROOM_LEN){p.textContent=`코드는 ${ROOM_LEN}글자예요. 다시 확인해 주세요.`;return;}end(c);}],['닫기',(t,p,end)=>end()]]);if(v)await roomEnter(v,0);}
async function roomEnter(code,made){const R=G.room;if(!await R.join(code))return;sfx('secret');if(made)return roomShow();for(let i=0;i<150&&!R.pals.size;i++)await wait(1);await say('',R.pals.size?`방에 들어왔다! 지금 ${R.pals.size+1}명이 있다.\n친구 앞에서 확인을 누르면 같이 놀 수 있다.`:'방에 들어왔는데 아직 아무도 없다.\n친구가 나갔거나, 코드가 다를 수 있다.');}
const roomLink=()=>location.origin+location.pathname+'#room='+G.room.code;
const roomShow=()=>codeBox(`방 코드: ${G.room.code}\n친구가 메뉴의 "온라인"에서 이 코드를 넣으면 만날 수 있어요. 아래 글을 보내도 돼요.\n(코드를 아는 사람은 누구나 들어올 수 있으니 친구에게만!)`,`별씨앗 같이 하자! 방 코드: ${G.room.code}\n${roomLink()}`,[['복사',async(t,p)=>{t.select();let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true;}catch(e){ok=document.execCommand('copy');}p.textContent=ok?'복사했어요! 친구에게 보내세요.':'글자를 길게 눌러 직접 복사해 주세요.';}],['닫기',(t,p,end)=>end()]]);
async function roomMenu(){const R=G.room;if(!R.can())return say('','여기서는 온라인을 쓸 수 없다. 인터넷 주소로 들어온 게임에서 된다.');
 if(!R.code){const i=await choose([{label:'방 만들기',desc:'코드가 나온다. 친구에게 알려 주자.'},{label:'코드로 들어가기',desc:'친구가 알려 준 코드를 넣는다.'},{label:'길드와 길드전',desc:'길드를 만들거나, 혼자 이글이와 연습한다.'}],{x:190,y:150,w:260});if(i===0)await roomEnter(roomNew(),1);if(i===1)await roomType();if(i===2)await guildMenu();return;}
 const ps=[...R.pals.values()],i=await choose([{label:'말하기'},{label:'이모티콘'},{label:'방 코드 보기'},{label:'방에서 나가기',color:'#ff9f9f'},{label:'길드와 길드전',color:'#ffd866'},...ps.map(p=>({label:p.name,color:'#9fe0ff',right:p.st==='b'?'전투 중':p.map===G.S.map?'같은 곳':PLACE[p.map]||'첫 화면'}))],{x:120,y:84,w:400,under:()=>{box(120,20,400,58);text(`방 ${R.code} · ${R.pals.size+1}명`,320,38,{align:'center',color:'#ffd866'});}});
 if(i===0)roomSay();if(i===1)await roomEmote();if(i===2)await roomShow();if(i===3){R.leave();sfx('cancel');await say('','방에서 나왔다.');}if(i===4)await guildMenu();if(i>4)await palMenu(ps[i-5]);}
// 화면 왼쪽 위 단추. 링크(#room=코드)로 들어왔으면 게임을 시작한 뒤에 물어본다
{const btn=document.createElement('button');btn.id='roomBtn';btn.style.cssText='display:none;position:fixed;z-index:3;font:16px G11,sans-serif;color:#fff;background:#14283ccc;border:2px solid #9fe0ff99;border-radius:8px;padding:6px 10px';const free=()=>G.scene==='world'&&M&&G.S&&!G.busy&&!G.layers.length&&!G.say.box;btn.onclick=()=>{btn.blur();if(free())script(roomMenu);};document.body.append(btn);
 addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&G.room.code&&free()&&!document.getElementById('code')&&!document.getElementById('cheat')){e.preventDefault();roomSay();}});
 let link='';try{link=roomClean((/[#&]room=([^&]*)/.exec(location.hash)||[])[1]);if(link)history.replaceState(null,'',location.pathname+location.search);}catch(e){}
 const render0=render,tick0=tick;render=function(){render0();const on=G.room.can()&&G.scene==='world'&&!G.layers.length&&!G.busy&&!G.say.box;btn.style.display=on?'block':'none';if(!on)return;const r=cv.getBoundingClientRect(),s=G.room.code?`방 ${G.room.code} · ${G.room.pals.size+1}명`:'온라인';if(btn.textContent!==s)btn.textContent=s;btn.style.left=r.left+6+'px';btn.style.top=r.top+6+'px';};
 tick=function(){tick0();if(link.length===ROOM_LEN&&free()&&G.S.flags.intro&&G.room.can()){const c=link;link='';if(c===G.room.code)return;script(async()=>{await say('',`친구가 온라인 방으로 불렀다! (코드 ${c})`);if(await choose([{label:'들어가기'},{label:'다음에'}],{x:400,y:200,w:200})===0)await roomEnter(c,0);});}};}
