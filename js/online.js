'use strict';
// ───── 접속자 수 ───── 지금 게임 화면을 켜 둔 기기가 몇 대인지 센다.
// 무료 공개 중계 서버(EMQX, MQTT)로 주고받는다. 보내는 것은 켤 때마다 새로 뽑는 무작위 글자 8개, 별명, 레벨, 게임 속 장소뿐이다.
// 누구나 볼 수 있는 곳이므로 진짜 이름, 저장 내용, 실제 위치는 절대 보내지 않는다. 별명은 저절로 지어 주고 메뉴에서 바꿀 수 있다
// 서버가 안 되면 숫자만 안 나오고 게임은 그대로 된다
G.online=0;
// 별명: 처음에는 저절로 짓는다
const NICKS=[['졸린','용감한','배고픈','반짝이는','수줍은','날쌘','느긋한','엉뚱한','씩씩한','몽롱한'],['개구리','너구리','부엉이','고양이','다람쥐','문어','토끼','거북이','여우','해파리']];
const nickClean=s=>String(s||'').replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9 ]/g,'').replace(/\s+/g,' ').trim().slice(0,10);
function nick(v){try{if(v){localStorage.setItem('starseed_nick',v);G.nick=v;}G.nick=G.nick||nickClean(localStorage.getItem('starseed_nick'));}catch(e){}if(!G.nick){G.nick=pick(NICKS[0])+' '+pick(NICKS[1]);try{localStorage.setItem('starseed_nick',G.nick);}catch(e){}}return G.nick;}
async function nickMenu(){const v=await codeBox('접속자 목록에 보일 별명이에요. (열 글자까지)\n누구나 볼 수 있으니 진짜 이름은 쓰지 마세요.\n지금 별명: '+nick(),'',[['바꾸기',(t,p,end)=>{const s=nickClean(t.value);if(!s){p.textContent='한글, 영어, 숫자로 써 주세요.';return;}end(s);}],['닫기',(t,p,end)=>end()]]);if(v){nick(v);await say('',`별명을 "${v}"(으)로 바꿨다!`);}}
// 다른 파일이 쓰는 창구 (js/sleeve.js, js/cheat.js)
const NETV=9; // 새 종류의 선물을 더하면 올린다 (1 처음, 2 달빛 난사, 3 최종 각성과 노히트 기록, 4 미루 노히트 기록, 5 여왕 노히트 기록, 6 서버 말하기, 7 부활의 부적, 8 저장 고치기, 9 등불)
G.net={id:'',on:null,tell:()=>false,people:()=>[],sent:new Map(),v:0,changed(){this.v++;}};
{const h=location.hostname,forced=/[?&]online\b/.test(location.search);
 if(h==='yangs77771-del.github.io'||h==='localhost'||forced){
  const TOPIC='starseed-rpg/7c1e94/'+(forced?'test':'here'),BEAT=20000,GONE=50000,te=new TextEncoder(),td=new TextDecoder();
  const id=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>(b%36).toString(36)).join(''),seen=new Map(),info=new Map();
  let room=null,ws=null,ready=false,buf=[],tries=0,retry=0,answer=0,last=0;
  const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b];};
  const send=(type,body)=>{if(!ws||ws.readyState!==1)return;let n=body.length;const h=[type];do{h.push(n>127?n&127|128:n);n>>=7;}while(n);ws.send(new Uint8Array([...h,...body]));};
  const tell=s=>{if(ready){send(0x30,[...str(TOPIC),...te.encode(s)]);last=Date.now();return true;}return false;};
  // 내 소개: ~글자|별명|레벨|장소|상태(b 전투, w 걷는 중, t 첫 화면) 뒤에 판 번호
  const mine=()=>{const s=G.S,play=s&&G.scene!=='title'&&G.scene!=='boot';return['~'+id,nick(),play?s.lv:0,play?typeof KEYS==='undefined'?'miru':s.map:'',(play?G.scene==='battle'?'b':'w':'t')+NETV].join('|');};let told='';
  const hello=()=>{tell(id);tell(told=mine());};
  const count=()=>{const now=Date.now();for(const[k,t]of seen)if(now-t>GONE){seen.delete(k);info.delete(k);G.net.v++;}G.online=ready?seen.size+1:0;const b=document.getElementById('cheatBtn');if(b)b.textContent=G.online?`치트 · ${G.online}명 접속`:'치트';};
  const heard=s=>{if(s.length>400)return;if(s[0]==='~'){const p=s.slice(1).split('|');if(p.length===5&&/^[a-z0-9]{8}$/.test(p[0])&&p[0]!==id&&(info.has(p[0])||info.size<999)){const q={id:p[0],name:nickClean(p[1])||'?',lv:clamp(p[2]|0,0,99),map:/^[a-z0-9]{0,10}$/.test(p[3])?p[3]:'',st:p[4][0],v:p[4].slice(1)|0};if(JSON.stringify(q)!==JSON.stringify(info.get(p[0]))){info.set(p[0],q);G.net.v++;}}return;}
   if(/^[gabr]\|/.test(s)){if(G.net.on)G.net.on(s.split('|'));return;}if(!/^-?[a-z0-9]{8}$/.test(s))return;const bye=s[0]==='-',who=bye?s.slice(1):s;if(who===id)return;if(bye){seen.delete(who);info.delete(who);G.net.v++;}else{if(!seen.has(who)){if(seen.size>998)return;if(!answer)answer=setTimeout(()=>{answer=0;hello();},300+Math.random()*1500);G.net.v++;}seen.set(who,Date.now());}count();};
  // 접속 중인 사람. 소개가 없으면 예전 판을 켜 둔 사람이다
  Object.assign(G.net,{id,tell,people(){if(!ready)return[];const p=mine().slice(1).split('|');return[{id,name:p[1],lv:+p[2],map:p[3],st:p[4][0],v:NETV,me:1},...[...seen.keys()].map(k=>info.get(k)||{id:k,old:1,name:'예전 판'})];}});
  // 받은 바이트에서 완성된 묶음만 꺼낸다
  const read=()=>{for(;;){let n=0,i=1,m=1;for(;;){if(i>=buf.length)return;const b=buf[i++];n+=(b&127)*m;m*=128;if(b<128)break;if(i>4)return ws.close();}if(n>4096)return ws.close();if(buf.length<i+n)return;const type=buf[0]>>4,p=buf.slice(i,i+n);buf=buf.slice(i+n);
   if(type===2){if(p[1]!==0)return ws.close();send(0x82,[0,1,...str(TOPIC),0]);if(room)send(0x82,[0,2,...str(room.topic),0]);}
   else if(type===9){if(p[1]!==1)continue;ready=true;tries=0;hello();count();G.net.v++;}
   else if(type===3){const l=(p[0]<<8)|p[1];const tp=td.decode(new Uint8Array(p.slice(2,2+l)));if(tp===TOPIC)heard(td.decode(new Uint8Array(p.slice(2+l))));else if(room&&tp===room.topic)room.on(p.slice(2+l));}}};
  // 온라인 방 (js/room.js): 방마다 다른 이름으로 따로 주고받는다
  Object.assign(G.net,{join(topic,on){G.net.part();room={topic,on};if(ready)send(0x82,[0,2,...str(topic),0]);},part(){if(room&&ready)send(0xa2,[0,3,...str(room.topic)]);room=null;},room(b){if(!ready||!room)return false;send(0x30,[...str(room.topic),...b]);return true;}});
  const connect=()=>{clearTimeout(retry);if(ws||document.hidden)return;let w;try{w=ws=new WebSocket('wss://broker.emqx.io:8084/mqtt','mqtt');}catch(e){return;}w.binaryType='arraybuffer';buf=[];
   w.onopen=()=>send(0x10,[...str('MQTT'),4,2,0,60,...str('ss'+id+(Date.now()%1e6).toString(36))]);
   w.onmessage=e=>{if(w!==ws||!(e.data instanceof ArrayBuffer))return;buf.push(...new Uint8Array(e.data));read();};
   w.onclose=()=>{if(w!==ws)return;ws=null;ready=false;seen.clear();info.clear();G.net.v++;count();if(!document.hidden)retry=setTimeout(connect,Math.min(120000,5000*2**tries++));};};
  // 화면을 끄거나 다른 앱으로 가면 나간 것으로 센다
  const leave=()=>{clearTimeout(retry);if(!ws)return;tell('-'+id);const w=ws;ws=null;ready=false;seen.clear();info.clear();G.net.v++;try{w.close();}catch(e){}count();};
  document.addEventListener('visibilitychange',()=>document.hidden?leave():connect());addEventListener('pagehide',leave);addEventListener('pageshow',connect);
  setInterval(()=>{if(ready&&Date.now()-last>=BEAT)hello();else if(ready&&told!==mine())tell(told=mine());count();},5000);connect();
 }}
// 첫 화면에 표시
function drawOnline(){if(!G.online)return;const s=`지금 ${G.online}명 접속 중`;g.fillStyle='#6ee787';g.beginPath();g.arc(20,24,4+Math.sin(G.t/25),0,7);g.fill();text(s,32,16,{small:1,color:'#d9ffe0'});}
