'use strict';
// ───── 소매넣기 ───── 만든 사람이 치트 창에서 접속 중인 사람을 골라 아이템을 바로 넣어 준다.
// 중계 서버는 누구나 쓸 수 있으므로, 만든 사람의 열쇠로 서명한 것만 받는다. 여기에는 확인용 공개 열쇠만 있다
// 서명하는 열쇠는 게임 파일 밖(saves/rpg-web/sleeve.key)에 있고, 절대 깃이나 온라인에 올리지 않는다
const SLEEVE_PUB={kty:'EC',crv:'P-256',x:'wNiEUUdPKEPZc-XvufyjbnJDyLKkpAkNiVw3Ms3Si_g',y:'1KqIIUwq4F3WsC1rTGPrNK7H2uGjBaotiyXB9WkGbeU'},SLEEVE_ALG={name:'ECDSA',namedCurve:'P-256'},SLEEVE_SIG={name:'ECDSA',hash:'SHA-256'};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const sleeveText=(to,gid,codes)=>new TextEncoder().encode(`starseed-sleeve|${to}|${gid}|${codes}`);
async function sleeveSign(jwk,to,gid,codes){return b64(await crypto.subtle.sign(SLEEVE_SIG,await crypto.subtle.importKey('jwk',jwk,SLEEVE_ALG,false,['sign']),sleeveText(to,gid,codes)));}
async function sleeveCheck(to,gid,codes,sig){try{return await crypto.subtle.verify(SLEEVE_SIG,await crypto.subtle.importKey('jwk',SLEEVE_PUB,SLEEVE_ALG,false,['verify']),unb64(sig),sleeveText(to,gid,codes));}catch(e){return false;}}
// ── 받는 쪽 ── 받은 것은 이 기기에 적어 두고, 걸어 다닐 때 한꺼번에 꺼낸다. 전투 중에 꺼내면 졌을 때 사라지기 때문이다
const sleeveBox=v=>{try{if(v===undefined){const a=JSON.parse(localStorage.getItem('starseed_sleeve')||'[]');return Array.isArray(a)?a:[];}localStorage.setItem('starseed_sleeve',JSON.stringify(v));}catch(e){}return[];};
G.toast=null;
{const seen=new Set();let busy=0;
 G.net.on=async p=>{ // g|받을 사람|선물 번호|내용|서명   a|선물 번호|상태
  if(p[0]==='a'&&p.length===3){const q=G.net.sent.get(p[1]);if(q){q.st=Math.max(q.st,+p[2]||0);G.net.changed();}return;}
  if(p[0]!=='g'||p.length!==5||p[1]!==G.net.id)return;const[,to,gid,codes,sig]=p;
  if(!/^[a-z0-9]{8}$/.test(gid)||!/^[a-z]{2}(\.[a-z]{2}){0,15}$/.test(codes)||seen.has(gid)||busy>8)return;
  busy++;const ok=await sleeveCheck(to,gid,codes,sig);busy--;if(!ok||seen.has(gid))return;seen.add(gid);
  const box=sleeveBox();if(box.length>=60)return;box.push(gid+'-'+codes);sleeveBox(box);G.net.tell('a|'+gid+'|1');G.toast={t:0,n:box.length};sfx('whoosh',1.3);};
 const tick0=tick;tick=function(){tick0();if(G.toast)G.toast.t++;if(G.t%20||typeof GIFTS==='undefined'||G.scene!=='world'||!G.S||G.busy||G.layers.length||!G.S.flags.intro||!M||!sleeveBox().some(giftRead))return;script(sleeveOpen);};
 const render0=render;render=function(){render0();const q=G.toast;if(!q)return;if(q.t>260||G.scene==='world'&&q.t>90){G.toast=null;return;}
  const m=G.scene==='battle'?`소매가 묵직해졌다! 싸움이 끝나면 열어 보자 (${q.n})`:`누가 소매에 뭔가를 쑥 넣었다! (${q.n})`;g.save();g.font='20px G9';const y=Math.min(0,-60+q.t*6)+(q.t<40?Math.sin(q.t)*2:0),w=Math.min(630,g.measureText(m).width+48),x=320-w/2;g.globalAlpha=clamp((260-q.t)/30,0,1);box(x,y+10,w,44);text(m,320,y+22,{small:1,align:'center',color:'#ffb3d9'});g.restore();};}
async function sleeveOpen(){const S=G.S,box=sleeveBox();sleeveBox(box.filter(q=>!giftRead(q)));const got=S.flags.gifts||[],n={},ids=[],adj=[];
 for(const q of box){const f=giftRead(q);if(!f||got.includes(f.id)||ids.includes(f.id))continue;ids.push(f.id);for(const k of f.ks){const r=GIFTS[k][1](S);if(ADJ.includes(k))adj.push(r);else n[k]=(n[k]||0)+1;}}
 if(!ids.length)return;S.flags.gifts=[...got,...ids].slice(-200);healAll();save();for(const i of ids)G.net.tell('a|'+i+'|2');G.net.changed();
 G.toast=null;if(adj.length){sfx('secret');await say('','게임을 만든 사람이 이 저장을 고쳤다.\n'+adj.slice(-2).join('\n'));if(!Object.keys(n).length)return;}
 sfx('whoosh');G.shake=6;await say('',ids.length>2?'쑥. 쑥쑥. 쑥쑥쑥!\n누가 소매에 뭔가를 마구 넣고 달아났다!':'쑥.\n누가 소매에 뭔가를 넣고 달아났다!');sfx('level');G.flash=1;
 const L=Object.keys(n).map(k=>GIFTS[k][0]+(n[k]>1?'  x'+n[k]:''));for(let i=0;i<L.length;i+=3)await say('',L.slice(i,i+3).join('\n'));
 await say('하루','...누구지? 고맙습니다!');if(n.aw||n.mx||n.nh)await say('',`"${skName('thousand')}" 스킬을 `+(S.slots.includes('thousand')?'끼워 두었다. 전투에서 써 보자!':'배웠다! 스킬 칸이 꽉 찼으니\n메뉴의 "스킬"에서 바꿔 끼우자.'));if(n.ln)await say('',worn('lantern')?'등불은 장신구 칸에 끼워 두었다.':'등불은 메뉴의 "장신구"에서 끼우자.');if(n.wp||n.mk)await say('','새 무기는 메뉴의 "무기"에서 바꿔 들자.');}
// ── 보내는 쪽 (치트 창) ──
let sleeveJwk=null;const KEYBOX='starseed_sleevekey';
async function sleeveUse(t){let j;try{j=JSON.parse(String(t).trim().replace(/^소매열쇠1\./,'').replace(/^(?!\{).*/s,m=>new TextDecoder().decode(unb64(m))));const s=await sleeveSign(j,'x','x','x');if(!await sleeveCheck('x','x','x',s))return false;}catch(e){return false;}sleeveJwk=j;try{localStorage.setItem(KEYBOX,JSON.stringify(j));}catch(e){}G.net.changed();return true;}
async function sleeveKey(){if(sleeveJwk)return true;let t=null;try{t=localStorage.getItem(KEYBOX);}catch(e){}if(t&&await sleeveUse(t))return true;
 if(['localhost','127.0.0.1'].includes(location.hostname))try{const r=await fetch('sleeve-key',{cache:'no-store'});if(r.ok)return sleeveUse(await r.text());}catch(e){}return false;}
const sleeveKeyCode=()=>'소매열쇠1.'+b64(new TextEncoder().encode(JSON.stringify(sleeveJwk)));
async function sleeveSend(ids,ks){if(!await sleeveKey())throw Error('소매넣기 열쇠가 없어요');const codes=ks.join('.');let n=0;for(const to of ids){const gid=giftMake(['xx']).slice(0,8),sig=await sleeveSign(sleeveJwk,to,gid,codes);if(!G.net.tell(['g',to,gid,codes,sig].join('|')))continue;G.net.sent.set(gid,{to,name:(G.net.people().find(p=>p.id===to)||{}).name||'?',st:0,at:Date.now()});n++;}
 while(G.net.sent.size>40)G.net.sent.delete(G.net.sent.keys().next().value);G.net.changed();return n;}
