'use strict';
// ───── 개발자용 치트 ───── 이 컴퓨터(localhost, 파일로 열기)나 주소 끝에 ?dev 를 붙여 들어온 기기에서만 보인다 (?dev=off 로 끈다)
// 여는 법: 오른쪽 위 "치트" 단추나 F2. 창이 열린 동안 게임은 멈춘다
{const q=new URLSearchParams(location.search).get('dev'),mem=v=>{try{if(v===undefined)return localStorage.getItem('starseed_dev');v?localStorage.setItem('starseed_dev',1):localStorage.removeItem('starseed_dev');}catch(e){}};
 if(q!=null)mem(q!=='off');
 if(q!=='off'&&(q!=null||mem()||location.protocol==='file:'||location.hostname==='localhost'))makeCheat();}
function makeCheat(){
 const MAIN=typeof KEYS!=='undefined',on={god:0,tp:0,big:0,safe:0,clip:0},kept={};let speed=1;const cart=new Set();let pane=null,msg='';
 // 치트를 처음 쓸 때 저장 칸마다 원래 상태를 따로 챙겨 둔다
 const bakKey=()=>'starseed_cheatbak_'+KEY,bak=()=>{try{return localStorage.getItem(bakKey());}catch(e){return null;}};
 const playing=()=>MAIN&&G.S&&G.scene!=='title'&&G.scene!=='boot';
 const mark=()=>{if(!playing()||G.S.flags.cheat||kept[KEY])return;G.S.px=Math.round(P.x/TS);G.S.py=Math.round(P.y/TS);try{localStorage.setItem(bakKey(),JSON.stringify(G.S));}catch(e){}kept[KEY]=1;G.S.flags.cheat=1;};
 const tick0=tick,dmg0=damage;
 tick=function(){if(pane)return;if(MAIN&&G.scene==='title')delete kept[KEY];
  if(on.god||on.tp||on.big||on.safe||on.clip||speed>1)mark();
  if(on.safe&&G.scene==='world'&&M)M.grace=Math.max(M.grace||0,2);
  if(B&&G.scene==='battle'){if(on.god){B.inv=5;if(B.lite!=null)B.lite=Math.max(B.lite,110);}if(on.tp)B.tp=100;}
  tick0();};
 damage=function(t,v,c){return dmg0(t,on.big&&t.e&&!t.k?v*100:v,c);};
 // 노클립과 이동 속도: 내 캐릭터에만 적용한다. 빨라도 벽을 뚫지 않게 조금씩 나눠 움직인다
 if(MAIN){const move0=moveBody;moveBody=function(o,dx,dy){if(o!==P||!on.clip&&speed===1)return move0(o,dx,dy);dx*=speed;dy*=speed;
  if(on.clip){const x=o.x,y=o.y;o.x=clamp(x+dx,0,(M.w-1)*TS);o.y=clamp(y+dy,0,(M.h-1)*TS);return o.x!==x||o.y!==y;}
  const n=Math.ceil(Math.hypot(dx,dy)/6);let ok=false;for(let i=0;i<n&&move0(o,dx/n,dy/n);i++)ok=true;return ok;};}
 // 벽 속에서 노클립을 끄면 가장 가까운 빈자리로 옮긴다
 const unstick=()=>{if(!M||G.scene!=='world'||freeAt(P.x,P.y))return;let best=null,d=1e9;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const q=Math.hypot(x*TS-P.x,y*TS-P.y);if(q<d&&freeAt(x*TS,y*TS)){d=q;best=[x*TS,y*TS];}}if(best){[P.x,P.y]=best;P.trail=P.trail.map(()=>[P.x,P.y,P.dir]);}};
 const free=()=>playing()&&G.scene==='world'&&!G.busy&&!G.layers.length;
 const need=(ok,why,f)=>()=>{if(!ok()){msg=why;return;}mark();msg=f()||'됐어요!';};
 const inGame=f=>need(playing,'저장 칸을 골라 게임을 시작한 뒤에 쓰세요.',f),walk=f=>need(free,'마을이나 숲을 걸어 다닐 때만 돼요. (전투, 대화, 메뉴 중에는 안 돼요)',f),fight=f=>need(()=>B&&G.scene==='battle'&&foes().length,'전투 중에만 돼요.',f);
 const IN3=['under','coast','tower'],go=(m,x,y,d=0)=>{const F=G.S.flags;delete F.stolen;if(IN3.includes(m)){story({...CH1,...CH2},{...CH1F,...CH2F});F.solo=1;}else delete F.solo;healAll();enterMap(m,x,y,d);pane&&close();};
 const CH1={intro:1,crafted:1,smith2:1,atkHint:1,dodgeHint:1,lumi:1,stone1:1,stone2:1,stone3:1,gate:1,ending:1},CH1F={tut:'friend',frog:'friend',metLumi:'friend',tengu:'friend',boss:'friend',shade:'friend'};
 const CH2={ch2:1,pa1:1,pa2:1,pa3:1,momMet:1,wellSeen:1,marketIn:1,memo:'name',m1:1,m3:1,v1:1,jar1:1,jar2:1,jar3:1,put1:1,put2:1,put3:1,shelves:1,dori:1,ch2end:1},CH2F={scale:'friend',metDori:'friend',ink:'friend',mung:'friend',gmung:'friend'};
 const story=(a,b)=>{const F=G.S.flags;Object.assign(F,a);for(const k in b)if(!F[k]||F[k]==='lose')F[k]=b[k];};
 const AWK={lampSeen:1,starlit:1,staff:1,p_e1:1,p_e2:1,p_e3:1,duoSeen:1,duo:'friend'},ch3=()=>{const S=G.S;story({...CH1,...CH2},{...CH1F,...CH2F});for(const k of SOLO)delete S.flags[k];S.lv=Math.max(S.lv,22);all(S.items,{skewer:1,tonic:1},4);};
 const lv=n=>inGame(()=>{const S=G.S;S.lv=clamp(n(S.lv),1,MAX_LV);S.exp=0;healAll();if(B)for(const m of B.party){m.st=stats(m.k);m.hp=m.st.hp;}save();return'레벨 '+S.lv;});
 const all=(o,src,n)=>{for(const k in src)o[k]=Math.max(o[k]||0,n);};
 const toggle=k=>()=>{on[k]^=1;if(k==='clip'&&!on.clip)unstick();msg=on[k]?'켰어요':'껐어요';};
 const LIST=()=>[
  ['켜고 끄기',[['god','무적'],['big','한 방에 쓰러뜨리기'],['tp','TP 무한'],...(MAIN?[['safe','몬스터가 안 쫓아옴'],['clip','노클립 (벽 통과)']]:[])].map(([k,n])=>[(on[k]?'● ':'○ ')+n,toggle(k),on[k]])],
  ['전투 중',[['체력 모두 회복',fight(()=>{for(const m of B.party){m.hp=m.st.hp;if(m.pose==='down')m.pose='idle';}})],['상대 체력 절반',fight(()=>{for(const f of foes())f.hp=Math.max(1,Math.min(f.hp,Math.floor(f.max*.49)));return'다음 턴부터 2페이즈예요 (있는 보스만)';})],['마음 100%',fight(()=>{for(const f of foes())f.mercy=100;return'"대화"에서 "친구가 되기"를 고르세요';})]]],
  ...(MAIN?[['성장',[['레벨 +1',lv(v=>v+1)],['레벨 +5',lv(v=>v+5)],['레벨 -1',lv(v=>v-1)],['최고 레벨',lv(()=>MAX_LV)],['스킬 점수 +20',inGame(()=>{G.S.pts+=20;save();return'스킬 점수 '+G.S.pts;})],['골드 +5000',inGame(()=>{G.S.gold+=5000;save();return'골드 '+G.S.gold;})]]],
  ['물건',[['모든 무기',inGame(()=>{const S=G.S;for(const id in WEAPONS)if(!S.weps.some(w=>w.id===id))S.weps.push({id,q:100,enh:0});save();return'무기 '+S.weps.length+'개';})],['지금 무기 최고 강화',inGame(()=>{const S=G.S;if(S.flags.stolen)return'지금은 무기를 도둑맞은 상태예요';const w=S.weps[S.wep];w.q=100;w.enh=ENH.length;save();return'품질 100, +'+ENH.length;})],['모든 장신구',inGame(()=>{all(G.S.gear,GEAR,1);save();return'메뉴의 장신구에서 끼세요';})],['아이템 10개씩',inGame(()=>{all(G.S.items,ITEMS,10);save();})],['재료 50개씩',inGame(()=>{all(G.S.mats,MATS,50);save();})],['모든 스킬북',inGame(()=>{for(const k in SKILLS)if(SKILLS[k].job==='book')G.S.books[k]=1;save();})]]],
  ['순간이동',[['허수 앞',walk(()=>{const F=G.S.flags;Object.assign(F,{lumi:1,p_hat:1,p_eye:1,p_heart:1,scareSeen:1});delete F.scare;go('ruins',19,24,1);})],['꽝이 앞',walk(()=>{const F=G.S.flags;story({...CH1,...CH2},{...CH1F,...CH2F});Object.assign(F,{p_t1:1,p_t2:1,p_t3:1,gachaSeen:1});delete F.gacha;go('market',31,24,1);})],...PLACES.map(([n,m,x,y,d])=>[n,walk(()=>go(m,x,y,d))])]],
  ['이야기 건너뛰기',[['1장 다 깬 상태로',walk(()=>{story(CH1,CH1F);go('village',12,13);})],['2장 다 깬 상태로',walk(()=>{story({...CH1,...CH2},{...CH1F,...CH2F});go('village',12,13);})],['3장 루미 혼자 (처음부터)',walk(()=>{ch3();pane&&close();script(soloStart);})],['3장 각성한 뒤',walk(()=>{ch3();Object.assign(G.S.flags,{lampSeen:1,starlit:1,staff:1,p_e1:1,p_e2:1,p_e3:1});go('under',30,12,3);})],['3장 등대 문 앞',walk(()=>{ch3();Object.assign(G.S.flags,AWK);go('coast',4,14,3);})],['3장 쨍쨍이 앞',walk(()=>{ch3();Object.assign(G.S.flags,AWK,{beam:1,mir:[0,1,1,0],diary:1});go('tower',8,10,1);})]]],
  ['친구에게 선물 (고른 뒤 링크 만들기)',[...Object.keys(GIFTS).map(k=>[(cart.has(k)?'● ':'○ ')+GIFTS[k][0],()=>{cart.has(k)?cart.delete(k):cart.add(k);msg=cart.size+'개 골랐어요';},cart.has(k)]),['선물 링크 만들기',()=>{if(!cart.size){msg='먼저 선물을 고르세요.';return;}const l=giftLink(giftMake([...cart])),n=[...cart].map(k=>GIFTS[k][0]).join(', ');cart.clear();close();codeBox(`선물: ${n}\n이 링크를 친구에게 보내세요. 저장 칸마다 한 번 받을 수 있어요.`,l,[['복사',async(t,p)=>{t.select();let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true;}catch(e){ok=document.execCommand('copy');}p.textContent=ok?'복사했어요! 친구에게 보내세요.':'글자를 길게 눌러 직접 복사해 주세요.';}],['닫기',(t,p,end)=>end()]]);}]]],
  ['되돌리기',[['치트 쓰기 전으로',()=>{const b=playing()&&G.S.flags.cheat&&bak();if(!b){msg='이 저장 칸에는 되돌릴 치트 기록이 없어요.';return;}if(!free()){msg='걸어 다닐 때만 돼요.';return;}for(const k in on)on[k]=0;speed=1;restore(G.S,b);delete kept[KEY];enterMap(G.S.map,G.S.px,G.S.py,0);healClamp();save();msg='치트 쓰기 전으로 돌아갔어요.';}]]]]:[])];
 const PLACES=[['별마루 마을','village',12,13,0],['달그림자 숲','forest',2,15,3],['잊힌 마을','ruins',2,18,3],['별지기 유적','temple',19,27,1],['쿵쿵이 앞','lair',9,13,1],['안개 고갯길','pass',2,8,3],['달무리 마을','moon',27,10,2],['그믐 야시장','market',19,3,0],['기억 창고','vault',19,27,1],['등불 마루','loft',10,15,1],['물 아래 마을','under',16,19,0],['등대 가는 길','coast',2,12,3],['등대 꼭대기','tower',8,12,1]];
 const css=document.createElement('style');css.textContent=`#cheatBtn{position:fixed;right:calc(8px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));z-index:5;font:15px G11,sans-serif;color:#fff;background:#2c2750cc;border:2px solid #7fe08a99;border-radius:8px;padding:6px 10px;opacity:.65}
#cheat{position:fixed;inset:0;z-index:6;background:#000a;display:flex;align-items:center;justify-content:center;font:16px G11,sans-serif;color:#fff;touch-action:auto}
#cheat>div{width:min(94vw,600px);max-height:94vh;overflow:auto;background:#07060d;border:4px solid #7fe08a;padding:14px;box-sizing:border-box}
#cheat h3{font:15px G11,sans-serif;color:#7fe08a;margin:12px 0 4px}#cheat p{margin:0;min-height:22px;color:#ffe27a;line-height:1.4}
#cheat button{font:15px G11,sans-serif;color:#fff;background:#2c2750;border:2px solid #5a5490;padding:8px 10px;margin:4px 6px 0 0}#cheat button.on{background:#1f5a34;border-color:#7fe08a}#cheat label{display:flex;align-items:center;gap:10px;margin-top:10px;color:#ffe27a}#cheat label span{min-width:150px}#cheat input{flex:1;height:32px;accent-color:#7fe08a}#cheat .x{float:right;margin:0;border-color:#ffb347}`;document.head.append(css);
 const btn=document.createElement('button');btn.id='cheatBtn';btn.textContent='치트';btn.onclick=()=>open();document.body.append(btn);
 const setSpeed=v=>clamp(Math.round(v*10)/10,1,10);
 function open(){if(pane)return;for(const k in held)release(k);msg='';pane=document.createElement('div');pane.id='cheat';pane.append(document.createElement('div'));pane.onclick=e=>{if(e.target===pane)close();};document.body.append(pane);fill();}
 function close(){if(!pane)return;pane.remove();pane=null;for(const k in hit)hit[k]=false;btn.blur();cv.focus();}
 function fill(){if(!pane)return;const d=pane.firstChild,top=d.scrollTop;d.textContent='';const add=(t,s,p=d)=>{const e=document.createElement(t);e.textContent=s;p.append(e);return e;};
  const x=add('button','닫기 (F2)');x.className='x';x.onclick=close;add('p',msg||'개발자용 치트');
  for(const [h,bs] of LIST()){add('h3',h);for(const [n,f,lit] of bs){const b=add('button',n);if(lit)b.className='on';b.onclick=()=>{try{f();}catch(e){msg='오류: '+e.message;}fill();};}
   if(MAIN&&h==='켜고 끄기'){const w=add('label',''),t=document.createElement('span'),i=document.createElement('input'),show=()=>{t.textContent='이동 속도 '+speed.toFixed(1)+'배 ';};i.type='range';i.min=1;i.max=10;i.step=.1;i.value=speed;i.oninput=()=>{speed=setSpeed(i.value);show();};show();w.append(t,i);}}d.scrollTop=top;const p=d.querySelector('p');if(msg&&top>30){p.style.cssText='position:sticky;top:-14px;background:#07060d;padding:8px 0';}}
 addEventListener('keydown',e=>{if(e.code==='F2'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pane?close():open();return;}if(pane){e.stopImmediatePropagation();if(e.code==='Escape')close();}},true);
 G.cheat={on,open,close,speed:v=>speed=setSpeed(v),press:n=>{const b=LIST().flatMap(s=>s[1]).find(b=>b[0].replace(/^[●○] /,'')===n);if(!b)throw Error('치트 없음 '+n);msg='';b[1]();return msg;}}; // 시험용
}
