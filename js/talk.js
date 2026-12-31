'use strict';
// ───── 서버 말하기 ───── 만든 사람이 쓴 말이 접속한 모두의 화면 위에 크게 뜬다. 원할 때만 답장을 받는다.
// 소매넣기와 같은 열쇠로 서명한 말만 띄우므로 다른 사람은 흉내 낼 수 없다. 답장은 말한 기기에만 보인다
// 중계 서버는 공개된 곳이라 말도 답장도 비밀이 아니다. 진짜 이름이나 연락처는 쓰지 않는다
const SAY_MAX=60,ANS_MAX=40,ANS_EACH=3;
const sayClean=(s,n)=>[...String(s||'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()].slice(0,n).join('');
const sayPack=s=>b64(new TextEncoder().encode(s)),sayOpen=(s,n)=>{try{return sayClean(new TextDecoder().decode(unb64(s)),n);}catch(e){return'';}};
const sayBytes=(id,at,ans,body)=>new TextEncoder().encode(`starseed-say|${id}|${at}|${ans}|${body}`);
const saySeen=new Set(),saySent=new Map(); // 받은 말 번호, 내가 보낸 말
G.say={q:[],now:null,ask:null,log:[],box:null};
async function sayCheck(id,at,ans,body,sig){try{return await crypto.subtle.verify(SLEEVE_SIG,await crypto.subtle.importKey('jwk',SLEEVE_PUB,SLEEVE_ALG,false,['verify']),unb64(sig),sayBytes(id,at,ans,body));}catch(e){return false;}}
async function saySend(s,ans){s=sayClean(s,SAY_MAX);if(!s)throw Error('할 말을 써 주세요.');if(!await sleeveKey())throw Error('이 기기에 열쇠가 없어요. 치트 창의 "열쇠 넣기"를 먼저 해 주세요.');
 const id=giftId(),at=Date.now(),body=sayPack(s),sig=b64(await crypto.subtle.sign(SLEEVE_SIG,await crypto.subtle.importKey('jwk',sleeveJwk,SLEEVE_ALG,false,['sign']),sayBytes(id,at,ans?1:0,body)));
 saySent.set(id,{s,ans,who:new Map()});if(!G.net.tell(['b',id,at,ans?1:0,body,sig].join('|'))){saySent.delete(id);throw Error('중계 서버에 연결이 안 됐어요. 잠시 뒤에 다시 해 주세요.');}return id;}
const giftId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>(b%36).toString(36)).join('');
{const on0=G.net.on;let busy=0;
 G.net.on=async p=>{ // b|번호|시각|답장 받기|말|서명   r|말 번호|보낸 기기|별명|답
  if(p[0]==='b'){if(p.length!==6||busy>4)return;const[,id,at,ans,body,sig]=p;if(!/^[a-z0-9]{8}$/.test(id)||!/^\d{13}$/.test(at)||!/^[01]$/.test(ans)||saySeen.has(id)||Math.abs(Date.now()-at)>6e5)return;
   busy++;const ok=await sayCheck(id,at,ans,body,sig);busy--;if(!ok||saySeen.has(id))return;saySeen.add(id);const s=sayOpen(body,SAY_MAX);if(s&&G.say.q.length<9)G.say.q.push({id,s,ans:ans==='1'&&!saySent.has(id),big:1});return;}
  if(p[0]==='r'){const q=saySent.get(p[1]);if(p.length!==5||!q||!q.ans||!/^[a-z0-9]{8}$/.test(p[2]))return;const n=q.who.get(p[2])||0,s=sayOpen(p[4],ANS_MAX);if(!s||n>=ANS_EACH||!n&&q.who.size>=200)return;q.who.set(p[2],n+1);
   const a={name:nickClean(p[3])||'?',s};G.say.log.unshift(a);G.say.log.length=Math.min(30,G.say.log.length);if(G.say.q.length<30)G.say.q.push(a);G.net.changed();return;}
  if(on0)return on0(p);};}
// 글 쓰는 창. 열려 있는 동안 게임은 멈춘다
function sayBox(msg,max,btns){if(G.say.box)return;for(const k in held)release(k);const d=document.createElement('div');d.id='code';d.innerHTML='<div><p></p><textarea spellcheck="false" style="font:22px G11,sans-serif"></textarea><p style="margin:6px 0 0;color:#ffe27a"></p></div>';const q=d.firstChild,[p,m]=q.querySelectorAll('p'),t=q.querySelector('textarea');p.textContent=msg;t.maxLength=max;
 const show=()=>m.textContent=`${[...t.value].length} / ${max}`,end=()=>{d.remove();G.say.box=null;for(const k in hit)hit[k]=false;cv.focus();},run=f=>async()=>{if(d.busy)return;d.busy=1;try{await f(t.value);end();}catch(e){m.textContent=e.message;}d.busy=0;};t.oninput=show;show();
 for(const k of['keydown','keyup'])d.addEventListener(k,e=>{e.stopPropagation();if(k==='keydown'&&!e.isComposing){if(e.key==='Escape')end();if(e.key==='Enter'){e.preventDefault();run(btns[0][1])();}}});
 for(const[n,f]of btns){const b=document.createElement('button');b.textContent=n;b.onclick=run(f);q.append(b);}const x=document.createElement('button');x.textContent='닫기';x.onclick=end;q.append(x);document.body.append(d);G.say.box=d;t.focus();}
const sayWrite=()=>sayBox('접속한 모두의 화면 위에 크게 떠요.\n(누구나 볼 수 있으니 진짜 이름이나 연락처는 쓰지 마세요)',SAY_MAX,[['보내기',s=>saySend(s,false)],['보내고 답 받기',s=>saySend(s,true)]]);
const sayAnswer=()=>{const a=G.say.ask;if(!a)return;sayBox(`"${a.s}"\n\n답장을 써 보세요. 진짜 이름이나 전화번호는 쓰지 마세요!`,ANS_MAX,[['답 보내기',s=>{s=sayClean(s,ANS_MAX);if(!s)throw Error('할 말을 써 주세요.');if(!G.net.tell(['r',a.id,G.net.id,nick(),sayPack(s)].join('|')))throw Error('연결이 끊겼어요. 잠시 뒤에 다시 해 주세요.');sfx('ok');if(++a.n>=ANS_EACH)G.say.ask=null;}]]);};
{const btn=document.createElement('button');btn.id='sayBtn';btn.textContent='답하기';btn.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);z-index:4;font:18px G11,sans-serif;color:#fff;background:#2c2750;border:3px solid #ffd866;border-radius:8px;padding:8px 18px';btn.onclick=()=>{btn.blur();sayAnswer();};document.body.append(btn);
 addEventListener('keydown',e=>{if(e.code!=='KeyT'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||G.say.box||document.getElementById('code')||document.getElementById('cheat'))return;if(G.say.ask){e.preventDefault();sayAnswer();}else if(document.getElementById('cheatBtn')){e.preventDefault();sleeveKey().then(ok=>ok&&sayWrite());}});
 // 탄막을 피하는 동안에는 가리지 않는다. 끝나면 이어서 보여 준다
 const dodging=()=>!!(B&&G.scene==='battle'&&B.box);
 const lay=q=>{const cut=(z,w)=>{g.font=z+'px G11';const out=[];let l='';for(const word of q.s.split(' ')){const t=l?l+' '+word:word;if(g.measureText(t).width<=w){l=t;continue;}if(l)out.push(l);l='';for(const c of word){if(g.measureText(l+c).width>w){out.push(l);l='';}l+=c;}}out.push(l);return out;};q.z=q.big?36:24;q.ls=cut(q.z,570);if(q.big&&q.ls.length>2){q.z=24;q.ls=cut(24,570);}q.h=(q.big?54:46)+q.ls.length*(q.z+8);q.T=(q.big?420:260)+[...q.s].length*5+(q.ans?240:0);q.t=0;};
 const tick0=tick;tick=function(){if(G.say.box)return;tick0();const Y=G.say;if(Y.ask&&!dodging()&&--Y.ask.left<=0)Y.ask=null;if(dodging())return;
  if(!Y.now&&Y.q.length){const q=Y.now=Y.q.shift();lay(q);sfx(q.big?'secret':'coin');if(q.big)Y.ask=q.ans?{id:q.id,s:q.s,n:0,left:q.T+1800}:null;}
  if(Y.now&&++Y.now.t>Y.now.T)Y.now=null;};
 const render0=render;render=function(){render0();const q=G.say.now,hide=dodging();let y=8;if(q&&!hide){y=Math.min(8,-q.h+q.t*9);g.save();g.globalAlpha=.94*clamp((q.T-q.t)/24,0,1);box(12,y,616,q.h,q.big?'#ffd866':'#9fe0ff');text(q.big?'★ 운영자의 말 ★':`${q.name}의 답장`,320,y+16,{small:1,align:'center',color:q.big?'#ffd866':'#9fe0ff'});q.ls.forEach((l,i)=>text(l,320,y+42+i*(q.z+8),{size:q.z,align:'center'}));g.restore();}
  const on=G.say.ask&&!hide&&!G.say.box;btn.style.display=on?'block':'none';if(on){const r=cv.getBoundingClientRect();btn.style.top=r.top+(q?Math.max(0,y+q.h)+6:6)/480*r.height+'px';btn.style.opacity=q?1:.7;}};}
