'use strict';
// ───── 접속자 수 ───── 지금 게임 화면을 켜 둔 기기가 몇 대인지 센다.
// 무료 공개 중계 서버(EMQX, MQTT)로 "여기 있음"만 주고받는다. 보내는 것은 켤 때마다 새로 뽑는 무작위 글자 8개뿐이고 이름, 저장, 위치는 보내지 않는다.
// 서버가 안 되면 숫자만 안 나오고 게임은 그대로 된다
G.online=0;
{const h=location.hostname,forced=/[?&]online\b/.test(location.search);
 if(h==='yangs77771-del.github.io'||h==='localhost'||forced){
  const TOPIC='starseed-rpg/7c1e94/'+(forced?'test':'here'),BEAT=20000,GONE=50000,te=new TextEncoder(),td=new TextDecoder();
  const id=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>(b%36).toString(36)).join(''),seen=new Map();
  let ws=null,ready=false,buf=[],tries=0,retry=0,answer=0,last=0;
  const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b];};
  const send=(type,body)=>{if(ws&&ws.readyState===1)ws.send(new Uint8Array([type,body.length,...body]));}; // 모두 127바이트보다 짧다
  const tell=s=>{if(ready){send(0x30,[...str(TOPIC),...te.encode(s)]);last=Date.now();}};
  const count=()=>{const now=Date.now();for(const[k,t]of seen)if(now-t>GONE)seen.delete(k);G.online=ready?seen.size+1:0;const b=document.getElementById('cheatBtn');if(b)b.textContent=G.online?`치트 · ${G.online}명 접속`:'치트';};
  const heard=s=>{if(!/^-?[a-z0-9]{8}$/.test(s))return;const bye=s[0]==='-',who=bye?s.slice(1):s;if(who===id)return;if(bye)seen.delete(who);else{if(!seen.has(who)){if(seen.size>998)return;if(!answer)answer=setTimeout(()=>{answer=0;tell(id);},300+Math.random()*1500);}seen.set(who,Date.now());}count();};
  // 받은 바이트에서 완성된 묶음만 꺼낸다
  const read=()=>{for(;;){let n=0,i=1,m=1;for(;;){if(i>=buf.length)return;const b=buf[i++];n+=(b&127)*m;m*=128;if(b<128)break;if(i>4)return ws.close();}if(n>4096)return ws.close();if(buf.length<i+n)return;const type=buf[0]>>4,p=buf.slice(i,i+n);buf=buf.slice(i+n);
   if(type===2){if(p[1]!==0)return ws.close();send(0x82,[0,1,...str(TOPIC),0]);}
   else if(type===9){ready=true;tries=0;tell(id);count();}
   else if(type===3){const l=(p[0]<<8)|p[1];if(td.decode(new Uint8Array(p.slice(2,2+l)))===TOPIC)heard(td.decode(new Uint8Array(p.slice(2+l))));}}};
  const connect=()=>{clearTimeout(retry);if(ws||document.hidden)return;let w;try{w=ws=new WebSocket('wss://broker.emqx.io:8084/mqtt','mqtt');}catch(e){return;}w.binaryType='arraybuffer';buf=[];
   w.onopen=()=>send(0x10,[...str('MQTT'),4,2,0,60,...str('ss'+id+(Date.now()%1e6).toString(36))]);
   w.onmessage=e=>{if(w!==ws||!(e.data instanceof ArrayBuffer))return;buf.push(...new Uint8Array(e.data));read();};
   w.onclose=()=>{if(w!==ws)return;ws=null;ready=false;seen.clear();count();if(!document.hidden)retry=setTimeout(connect,Math.min(120000,5000*2**tries++));};};
  // 화면을 끄거나 다른 앱으로 가면 나간 것으로 센다
  const leave=()=>{clearTimeout(retry);if(!ws)return;tell('-'+id);const w=ws;ws=null;ready=false;seen.clear();try{w.close();}catch(e){}count();};
  document.addEventListener('visibilitychange',()=>document.hidden?leave():connect());addEventListener('pagehide',leave);addEventListener('pageshow',connect);
  setInterval(()=>{if(ready&&Date.now()-last>=BEAT)tell(id);count();},5000);connect();
 }}
// 첫 화면에 표시
function drawOnline(){if(!G.online)return;const s=`지금 ${G.online}명 접속 중`;g.fillStyle='#6ee787';g.beginPath();g.arc(20,24,4+Math.sin(G.t/25),0,7);g.fill();text(s,32,16,{small:1,color:'#d9ffe0'});}
