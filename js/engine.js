'use strict';
const cv=document.getElementById('c'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const G={scene:'boot',t:0,busy:0,layers:[],waits:[],fade:0,shake:0,flash:0,S:null,vol:.6};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
// ── 자료 읽기 ──
const IMG={};
const IMG_NAMES=('hwa TilesetFloor TilesetNature TilesetHouse TilesetWater TilesetElement chest boss fx_cut fx_cutx fx_boom fx_thunder fx_ice fx_spark b_ball b_rock b_leaf TilesetVillageAbandoned TilesetTemple snake lantern lizard spirit eye skull frog frog_face tengu tengu_face shade shade_face scare scare_face scarepole dummy dummy_face fx_circle fx_claw fx_curve fx_water fx_spike fx_flam '+Object.keys(WEAPONS).map(k=>'w_'+k).join(' ')+' '+
 ['hero','lumi','warrior','mage','rogue','elder','master','shop','inn','kid','smith','slime','mushroom','bat'].map(n=>n+' '+n+'_face').join(' ')+' boss_face').split(' ').concat(IMG2);
function loadAll(){
 const ps=IMG_NAMES.map(n=>new Promise((ok,no)=>{const i=IMG[n]=new Image(),u='assets/img/'+n+'.png';let k=0;i.onload=ok;i.onerror=()=>{if(++k>5)no(new Error('그림 없음: '+n));else setTimeout(()=>{i.src=u+'?r='+k;},300*k);};i.src=u;})); // 인터넷이 잠깐 끊겨도 다섯 번까지 다시 받는다
 ps.push(document.fonts.load('24px G11','가'),document.fonts.load('20px G9','가'));
 return Promise.all(ps);
}
// ── 소리 ──
const SFX={},BGM={cur:null,name:''};
const SV={move:.35,ok:.45,cancel:.45,talk:.16,graze:.3,hit:.7,hurt:.8,whoosh:.5};
function sfx(n,rate){ if(!SFX[n]){SFX[n]=[0,1,2].map(()=>{const a=new Audio('assets/sfx/'+n+'.wav');a.preload='auto';return a;});SFX[n].i=0;}
 const p=SFX[n],a=p[p.i=(p.i+1)%3];a.volume=clamp((SV[n]||.6)*G.vol*1.4,0,1);a.playbackRate=rate||1;try{a.currentTime=0;}catch(e){}const q=a.play();q&&q.catch(()=>{});}
// 직접 만든 노래(mp3). 파일이 없으면 뒤에 적은 원래 노래가 나온다
const SONGS={hidden1:'hidden',kkwang1:'kkwang'};
function bgm(n){ if(BGM.name===n)return;BGM.name=n;if(BGM.cur){BGM.cur.pause();BGM.cur=null;}
 if(!n)return;const go=f=>{const a=BGM.cur=new Audio('assets/bgm/'+f);a.loop=true;a.volume=G.vol*.55;a.play().catch(()=>{});return a;};
 const a=go(n+(SONGS[n]?'.mp3':'.ogg'));if(SONGS[n])a.onerror=()=>{if(BGM.cur===a)go(SONGS[n]+'.ogg');};}
function setVol(v){G.vol=clamp(Math.round(v*10)/10,0,1);if(BGM.cur)BGM.cur.volume=G.vol*.55;try{localStorage.setItem('starseed_vol',G.vol);}catch(e){}}
const kickAudio=()=>{if(BGM.cur&&BGM.cur.paused&&!document.hidden)BGM.cur.play().catch(()=>{});};
document.addEventListener('visibilitychange',()=>{if(BGM.cur)document.hidden?BGM.cur.pause():BGM.cur.play().catch(()=>{});});
// ── 조작 ── (e.code를 써서 한글 입력 상태에서도 동작)
const KEYMAP={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',
 KeyZ:'ok',Enter:'ok',Space:'ok',KeyX:'no',ShiftLeft:'no',ShiftRight:'no',Backspace:'no',KeyC:'menu',Escape:'menu'};
const held={},hit={};
function press(k){if(!held[k])hit[k]=true;held[k]=true;kickAudio();}
function release(k){held[k]=false;}
addEventListener('keydown',e=>{const k=KEYMAP[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(!e.repeat)press(k);});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k)release(k);});
addEventListener('blur',()=>{for(const k in held)held[k]=false;});
const isTouch=()=>document.body.classList.contains('touch');
(function touch(){
 const $=id=>document.getElementById(id),on=()=>{if(!isTouch()){document.body.classList.add('touch');fit();}};
 if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
 addEventListener('touchstart',on,{passive:true});addEventListener('touchend',kickAudio,{passive:true});addEventListener('contextmenu',e=>{if(isTouch()&&!e.target.closest('#code'))e.preventDefault();});
 // 화면의 글자를 직접 누르기
 const tap=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*640,y=(e.clientY-r.top)/r.height*480;if(x>=0&&y>=0&&x<640&&y<480)hit.tap=[x,y];kickAudio();};
 cv.onpointerdown=e=>{if(isTouch())tap(e);};
 // 왼쪽 아무 데나 대면 그 자리가 스틱의 가운데가 된다. 짧게 톡 치면 화면 누르기
 const zn=$('zone'),st=$('stick'),kn=$('knob'),K=['left','right','up','down'];let id=null,cx=0,cy=0,far=0,t0=0;
 const mv=e=>{let x=e.clientX-cx,y=e.clientY-cy;const d=Math.hypot(x,y),R=st.offsetWidth/2,m=Math.min(d,R*.75)/(d||1);far=Math.max(far,d);
  if(d>R*1.3){const q=1-R*1.3/d;cx+=x*q;cy+=y*q;st.style.left=cx-R+'px';st.style.top=cy-R+'px';}
  kn.style.transform=`translate(${x*m}px,${y*m}px)`;const s=(k,v)=>v?held[k]||press(k):release(k),a=d>12;s('left',a&&x<-d*.38);s('right',a&&x>d*.38);s('up',a&&y<-d*.38);s('down',a&&y>d*.38);};
 zn.onpointerdown=e=>{if(id!==null)return;id=e.pointerId;zn.setPointerCapture(id);cx=e.clientX;cy=e.clientY;far=0;t0=performance.now();const R=st.offsetWidth/2;st.style.bottom='auto';st.style.left=cx-R+'px';st.style.top=cy-R+'px';mv(e);};
 zn.onpointermove=e=>{if(e.pointerId===id)mv(e);};
 zn.onpointerup=zn.onpointercancel=e=>{if(e.pointerId!==id)return;id=null;kn.style.transform='';st.style.left=st.style.top=st.style.bottom='';K.forEach(release);if(e.type==='pointerup'&&far<10&&performance.now()-t0<260)tap(e);};
 document.querySelectorAll('.b[data-k]').forEach(b=>{b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);b.classList.add('on');press(b.dataset.k);};b.onpointerup=b.onpointercancel=()=>{b.classList.remove('on');release(b.dataset.k);};});
 const f=$('bFull'),R=document.documentElement;if(!R.requestFullscreen)f.style.display='none';else f.onclick=()=>document.fullscreenElement?document.exitFullscreen():R.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{});
})();
// 휴대폰에서는 양옆(가로)이나 아래(세로)에 버튼 자리를 남긴다
function fit(){const t=isTouch(),p=innerHeight>innerWidth,s=t?p?Math.min(innerWidth/640,(innerHeight-250)/480):Math.min(innerHeight/480,(innerWidth-208)/640):Math.min(innerWidth/640,innerHeight/480);cv.style.width=640*s+'px';cv.style.height=480*s+'px';}
// 키보드 안내를 버튼 안내로 바꾼다
const HINT=[[/확인\(Z\)/g,'확인 버튼'],[/메뉴\(C\)/g,'메뉴 버튼'],[/X 키/g,'달리기 버튼'],[/확인 키/g,'확인 버튼'],[/방향키로/g,'스틱으로'],[/← → 로/g,'스틱 좌우로']],hint=s=>{s=String(s);if(isTouch())for(const [a,b] of HINT)s=s.replace(a,b);return s;};
addEventListener('resize',fit);fit();
// ── 그리기 ──
function text(s,x,y,o={}){s=hint(s);g.font=o.small?'20px G9':(o.size||24)+'px G11';g.textBaseline='top';g.textAlign=o.align||'left';
 if(o.shadow!==0){g.fillStyle=o.shadow||'#000';g.fillText(s,x+2,y+2);}g.fillStyle=o.color||'#fff';g.fillText(s,x,y);}
function box(x,y,w,h,c='#fff'){g.fillStyle='#000';g.fillRect(x,y,w,h);g.fillStyle=c;g.fillRect(x+4,y+4,w-8,h-8);g.fillStyle='#07060d';g.fillRect(x+8,y+8,w-16,h-16);}
function bar(x,y,w,h,r,c,bg='#4a1420'){g.fillStyle='#000';g.fillRect(x-2,y-2,w+4,h+4);g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle=c;g.fillRect(x,y,Math.round(w*clamp(r,0,1)),h);}
// 캐릭터 시트: 열=아래/위/왼쪽/오른쪽, 행=동작
function actor(n,col,row,x,y,s,o={}){const i=IMG[n];if(row*16>=i.height)row%=i.height/16;g.save();if(o.alpha!=null)g.globalAlpha=o.alpha;if(o.filter)g.filter=o.filter;g.drawImage(i,col*16,row*16,16,16,Math.round(x),Math.round(y),16*s,16*s);g.restore();}
function wrap(s,w,small){s=hint(s);g.font=small?'20px G9':'24px G11';const out=[];for(const para of s.split('\n')){let line='';for(const word of para.split(' ')){
  const t=line?line+' '+word:word;if(g.measureText(t).width<=w){line=t;continue;}if(line)out.push(line);line='';
  for(const ch of word){if(g.measureText(line+ch).width>w){out.push(line);line='';}line+=ch;}}out.push(line);}return out;}
// ── 시간과 화면 겹침 ── 스크립트는 async 함수로 쓰고, 아래 약속들이 매 프레임 풀린다
const wait=n=>new Promise(r=>G.waits.push({n,r}));
const until=f=>new Promise(r=>G.waits.push({f,r}));
function layer(l){return new Promise(r=>{l.close=v=>{const i=G.layers.indexOf(l);if(i>=0)G.layers.splice(i,1);r(v);};G.layers.push(l);});}
async function script(f){G.busy++;try{return await f();}finally{G.busy--;}}
async function fadeTo(v,n=18){const a=G.fade;for(let i=1;i<=n;i++){G.fade=a+(v-a)*i/n;await wait(1);}}
// ── 대화 ──
const SPEAK={하루:()=>heroImg(),루미:()=>'lumi',촌장:()=>'elder',스승:()=>'master',상인:()=>'shop',여관주인:()=>'inn',꼬마:()=>'kid',쿵쿵이:()=>'boss',대장장이:()=>'smith',꿀꺽이:()=>'frog',붉은날개:()=>'tengu',별그림자:()=>'shade',허수:()=>'scare','???':()=>'lumi','연습 더미':()=>'dummy',도리:()=>'dori','가면 쓴 아이':()=>'dori','루미 엄마':()=>'mom','빵집 주인':()=>'mom',뭉치:()=>'mung','그믐 뭉치':()=>'gmung',저울이:()=>'scale',먹물이:()=>'ink',꽝이:()=>'gacha',낚시꾼:()=>'fisher',악사:()=>'bard',할머니:()=>'gran','찻집 주인':()=>'tea',손님:()=>'guest','비친 하루':()=>'mharu','비친 도리':()=>'mdori',쨍쨍이:()=>'jjaeng'};
const PITCH={쿵쿵이:.6,허수:.8,'연습 더미':1.25,루미:1.3,도리:1.5,'가면 쓴 아이':1.5,뭉치:.62,'그믐 뭉치':.5,저울이:1.1,먹물이:.72,꽝이:1.7,'루미 엄마':1.15,'빵집 주인':1.15,할머니:.9,'비친 하루':.7,'비친 도리':1.1,쨍쨍이:1.6,'루미 아빠':.75,일지:.75};
function say(who,str,o={}){const face=who&&SPEAK[who]?SPEAK[who]()+'_face':null;const tx=face?134:34,lines=wrap(str,600-(face?100:0)-20);
 const pages=[];for(let i=0;i<lines.length;i+=who?3:4)pages.push(lines.slice(i,i+(who?3:4)));
 let p=0,n=0,t=0;const y0=o.top?12:328;
 return layer({update(){const len=pages[p].join('').length;t++;if(n<len){n+=1;if(t%4===0)sfx('talk',PITCH[who]||1);if((hit.no||hit.ok)&&t>3)n=len;}
   else if(hit.ok||hit.no||(held.no&&t%6===0)){if(++p>=pages.length){this.close();p--;}else{n=0;t=0;}}},
  draw(){box(10,y0,620,140);if(face){g.drawImage(IMG[face],28,y0+24,92,92);}let y=y0+20,c=n;if(who){text(who,tx,y,{color:'#ffd866'});y+=30;}
   for(const l of pages[p]){text(l.slice(0,Math.max(0,c)),tx,y);c-=l.length;y+=28;}
   if(n>=pages[p].join('').length&&G.t%40<26)text('▼',596,y0+106,{color:'#ffd866'});}});}
// 목록 고르기. opts: 글자 또는 {label,right,desc,off}. 취소하면 -1
function choose(opts,o={}){opts=opts.map(q=>typeof q==='string'?{label:q}:q);const rows=o.rows||Math.min(opts.length,8),w=o.w||260,h=rows*30+28,x=o.x??640-w-14,y=o.y??Math.max(8,320-h);let i=clamp(o.start||0,0,opts.length-1),off=0;
 return layer({tapAt(a,b){const k=off+Math.floor((b-y-14)/30);if(a<x||a>x+w||k<off||k>=Math.min(opts.length,off+rows))return;if(k===i)hit.ok=true;else{i=k;sfx('move');}},update(){const p=i;if(hit.up)i=(i+opts.length-1)%opts.length;if(hit.down)i=(i+1)%opts.length;if(p!==i)sfx('move');off=clamp(off,i-rows+1,i);
   if(hit.ok){if(opts[i].off){sfx('cancel');}else{sfx('ok');this.close(i);}}else if(hit.no&&o.cancel!==false){sfx('cancel');this.close(-1);}},
  draw(){if(o.under)o.under(i);box(x,y,w,h);for(let k=0;k<rows&&k+off<opts.length;k++){const q=opts[k+off],yy=y+16+k*30,c=q.off?'#77748a':q.color||(k+off===i?'#ffd866':'#fff');if(k+off===i)text('▶',x+16,yy,{color:'#ffd866',small:1});text(q.label,x+42,yy,{color:c});if(q.right!=null)text(q.right,x+w-18,yy+2,{align:'right',color:c,small:1});}
   if(off>0)text('▲',x+w/2,y-2,{small:1,align:'center'});if(off+rows<opts.length)text('▼',x+w/2,y+h-16,{small:1,align:'center'});
   const d=opts[i].desc;if(d){box(10,400,620,68);const L=wrap(d,578);if(L.length<2)text(d,30,422);else wrap(d,578,1).slice(0,2).forEach((q,n)=>text(q,30,411+n*25,{small:1}));}}});}
// ── 반복 ──
let sceneUpdate=()=>{},sceneDraw=()=>{};
function tick(){G.t++;const top=G.layers[G.layers.length-1];
 sceneUpdate(!top&&!G.busy);if(top){if(hit.tap&&!hit.ok)top.tapAt?top.tapAt(...hit.tap):top.noTap||(hit.ok=true);top.update();}
 const w=G.waits;G.waits=[];for(const q of w){if(q.f?q.f():--q.n<=0)q.r();else G.waits.push(q);}
 if(G.shake>0)G.shake-=.5;if(G.flash>0)G.flash-=.06;for(const k in hit)hit[k]=false;}
function render(){g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,640,480);
 if(G.shake>0)g.translate(Math.round(rand(-G.shake,G.shake)),Math.round(rand(-G.shake,G.shake)));sceneDraw();g.setTransform(1,0,0,1,0,0);
 if(G.flash>0){g.fillStyle=`rgba(255,255,255,${clamp(G.flash,0,1)})`;g.fillRect(0,0,640,480);}
 if(G.fade>0){g.fillStyle=`rgba(0,0,0,${G.fade})`;g.fillRect(0,0,640,480);}
 for(const l of G.layers)l.draw&&l.draw();}
let last=0,acc=0;
function loop(ts){requestAnimationFrame(loop);if(G.manual)return;acc+=Math.min(100,ts-last);last=ts;let n=0;while(acc>=1000/60&&n<4){tick();acc-=1000/60;n++;}if(n)render();}
