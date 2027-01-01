'use strict';
// ───── 미루 ───── 본편(js/miru.js)과 연습장(proto/miru.js)이 함께 쓰는 부분: 숫자와 말, 거울 상자, 살려 줄 때의 장면
ENEMIES.miru={name:'미루',img:'miru',one:1,hp:12000,atk:140,def:22,exp:0,gold:0,boss:true,scale:24,grow:[.07,.002,.045],pats:['m_meteor','m_arrows','m_pillars','m_lull','m_shards','m_rain'],pats2:['m_arrows','m_lull','m_rain','m_pillars','m_shards','m_meteor'],look:'물에 비친 루미. 그날 밤을 혼자 다 기억한다.\n꺼진 등을 꼭 안고 있다.',
 moods:[{say:['네가 잠들어서 그래.','왜 잤어? 왜 그날 잤어?'],right:'여섯 살이었다고 하기'},{say:['웃지 마. 웃으면 안 돼.','넌 좋겠다. 다 잊고 웃어서.'],right:'안아 주기'},{say:['등불이 꺼졌어.','켜도 켜도 또 꺼져.'],right:'같이 켜기'},{say:['...아빠는?','아빠 배, 아직 안 보여?'],right:'일지 읽어 주기'}],
 acts:[act('여섯 살이었다고 하기',7,'"우리 그때 여섯 살이었어. 졸린 게 당연해."\n미루의 손이 조금 느슨해진다.'),act('안아 주기',7,'루미는 웃지 않고 미루를 꼭 안았다.\n차갑던 어깨가 조금 따뜻해진다.'),act('같이 켜기',7,'둘이서 젖은 심지에 불을 붙였다.\n아주 잠깐, 불꽃이 살아났다.'),act('일지 읽어 주기',7,'"루미가 잘못한 게 아니다. 별이 지친 거다."\n미루가 그 줄을 몇 번이고 다시 본다.')]};
SPEAK['미루']=()=>'miru';PITCH['미루']=1.05;NAME.miru='미루';
// 미루 그림: 루미를 좌우로 뒤집고 푸르게 바꾼다 (왼쪽 보기와 오른쪽 보기 열도 맞바꾼다)
function makeMiru(){for(const n of['lumi','lumi_face']){const i=IMG[n],c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.imageSmoothingEnabled=false;x.filter='hue-rotate(205deg) saturate(.75) brightness(1.15)';
  if(n==='lumi_face'){x.translate(i.width,0);x.scale(-1,1);x.drawImage(i,0,0);}else for(let k=0;k<4;k++){const from=[0,1,3,2][k];x.save();x.translate(k*16+16,0);x.scale(-1,1);x.drawImage(i,from*16,0,16,i.height,0,0,16,i.height);x.restore();}
  IMG[n.replace('lumi','miru')]=c;}}
// 거울, 어둠, 거울 영혼을 그리는 덮개. 탄 위에 그려진다
const VEIL=document.createElement('canvas');VEIL.width=MBOX.w;VEIL.height=MBOX.h;
const veil=D=>({x:0,y:0,vx:0,vy:0,r:0,life:1e9,top:1,veil:1,hit:()=>99,draw(){const X=MBOX,s=D.s,m=D.m,L=B.lite;
 if(L!=null&&L<400){const c=VEIL.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,X.w,X.h);c.fillStyle='rgba(3,2,14,.95)';c.fillRect(0,0,X.w,X.h);c.globalCompositeOperation='destination-out';for(const q of[s,m]){const r=L+9+Math.sin(G.t/7)*1.5,k=c.createRadialGradient(q.x-X.x,q.y-X.y,L*.86,q.x-X.x,q.y-X.y,r);k.addColorStop(0,'rgba(0,0,0,1)');k.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=k;c.fillRect(0,0,X.w,X.h);}
  g.drawImage(VEIL,X.x,X.y);
  // 어둠 속에서도 예고는 보이고, 탄은 희미하게 반짝인다
  g.save();g.beginPath();g.rect(X.x,X.y,X.w,X.h);g.clip();for(const b of B.bullets){if(b.veil)continue;if(b.lit)b.draw(b);else if(b.t<70||b.t%46<12){g.globalAlpha=.45;g.fillStyle='#a9c8ff';g.fillRect(b.x-3,b.y-3,6,6);g.globalAlpha=1;}}g.restore();}
 g.fillStyle='rgba(190,230,255,.75)';g.fillRect(AX-1,X.y,2,X.h);const y=(G.t*2.2)%(X.h+60)-30;g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<24;i++){const q=X.y+y+i;if(q>X.y&&q<X.y+X.h)g.fillRect(AX-1,q,2,1);}
 if(!(B.inv&&B.inv%8<4)){glow(m.x,m.y,26,'130,190,255',.55);g.fillStyle=B.grz>.15?'#fff':'#6fb4ff';g.beginPath();g.moveTo(m.x,m.y-12);g.lineTo(m.x+8,m.y);g.lineTo(m.x,m.y+12);g.lineTo(m.x-8,m.y);g.fill();g.fillStyle='#eaf5ff';g.fillRect(m.x-2,m.y-3,4,6);}}});
// 불빛에 비치는 물 바닥. 어두운 단계에서만 깔린다 (warm이면 따뜻한 색)
const floor=warm=>({t:0,x:0,y:0,vx:0,vy:0,r:0,life:1e9,veil:1,hit:()=>99,draw(){if(B.lite==null)return;const X=MBOX;g.fillStyle=warm?'#6a4a2c':'#1b2c5c';g.fillRect(X.x,X.y,X.w,X.h);g.fillStyle=warm?'#8a6538':'#26407c';for(let y=0;y<9;y++)for(let x=0;x<8;x++){const w=X.x+((x*42+y*23+Math.sin(G.t/30+y)*6+300)%300);g.fillRect(w,X.y+8+y*19,Math.min(18,X.x+X.w-w),2);}}});
async function openBox(D,warm){B.box={...MBOX};B.soul=D.s;B.bullets=[];B.inv=0;B.took={};B.open=0;B.bullets.push(floor(warm),Object.assign(veil(D),{t:0}));}
async function closeBox(){B.bullets=[];for(let i=0;i<8;i++){B.open=1-(i+1)/8;await wait(1);}B.box=null;for(const m of B.party)if(m.pose==='guard')m.pose='idle';}
async function miruPhase(){const f=B.foes[0],dark=!!B.dark;B.mode='dodge';await layer({t:0,update(){if((hit.ok&&this.t>8)||++this.t>75)this.close();}});f.say='';
 const s={x:245,y:163},m={x:395,y:163},ps=dark?f.e.pats2:f.e.pats,p=ps[(B.turn-1)%ps.length],P=MPATS[p],mv=P.mv||1;
 const D={box:MBOX,s,m,hard:dark?1:0,easy:!dark&&B.turn<=2,add:b=>{b.t=0;b.src=f;B.bullets.push(b);}};await openBox(D);B.lite=dark?90:null;B.pat=p;
 await layer({t:0,update(){if(B.open<1){B.open=Math.min(1,B.open+.08);return;}const t=this.t++,v=(held.no?1.5:2.9)*mv*(B.spd||1),dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0),k=dx&&dy?.72:1;
   if(t<P.dur-60)P.tick(t,D);s.moving=m.moving=!!(dx||dy);s.x=clamp(s.x+dx*v*k,MBOX.x+11,AX-11);s.y=clamp(s.y+dy*v*k,MBOX.y+11,MBOX.y+MBOX.h-11);m.x=flip(s.x);m.y=s.y;
   if(B.inv>0)B.inv--;B.grz=(B.grz||0)*.85;if(B.lite!=null)B.lite=Math.max(LMIN,B.lite-.12);
   for(const b of B.bullets){b.t++;if(b.veil)continue;b.x+=b.vx;b.y+=b.vy;b.fn&&b.fn(b);if(b.dead)continue;if(b.t>(b.life||420)||b.x<-60||b.x>700||b.y>330){b.dead=true;continue;}
    const q=z=>b.hit?b.hit(b,z):Math.hypot(b.x-z.x,b.y-z.y)-b.r,d=Math.min(q(s),q(m));
    if(d<4.5){if(!B.inv){hurt(b);if(!b.hit)b.dead=true;}}else if(d<19.5&&!b.gz&&!B.inv){b.gz=1;B.tp=Math.min(100,B.tp+1.5);B.grz=1;if(B.lite!=null)B.lite=Math.min(130,B.lite+7);sfx('graze');}}
   B.bullets=B.bullets.filter(b=>!b.dead);if(!alive().length||t>P.dur)this.close();},
  draw(){if(mv<1&&this.t<150)text('자장가... 졸려서 영혼이 느려진다',320,268,{small:1,align:'center',color:'#d7b8ff'});}});
 await closeBox();B.lite=null;}
// 살려 줄 때: 불이 켜지고, 거울 영혼이 처음으로 똑같이 움직인다
async function reunion(){const f=B.foes[0];B.info='';f.say='';await note('미루: "...정말? 내 잘못, 아니야?"');bgm('sad');B.mode='dodge';const s={x:245,y:163},m={x:395,y:163},D={s,m};await openBox(D,1);B.lite=LMIN;B.dark=1;let go=0;
 await layer({t:0,update(){if(B.open<1){B.open=Math.min(1,B.open+.08);return;}this.t++;const dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0),k=dx&&dy?.72:1;s.x=clamp(s.x+dx*2.4*k,MBOX.x+11,AX-11);s.y=clamp(s.y+dy*2.4*k,MBOX.y+11,MBOX.y+MBOX.h-11);m.x=s.x+150;m.y=s.y;if(dx||dy)go+=1;if(this.t>420)go+=1;B.lite=LMIN+go*1.5;if(go>150){G.flash=1;sfx('secret');this.close();}},
  draw(){text(go<4?'움직여 보자':go<80?'거울 영혼이... 똑같이 움직인다':'불빛이 점점 커진다',320,268,{small:1,align:'center',color:'#ffe9b0'});}});
 await closeBox();B.lite=null;B.info='';}
