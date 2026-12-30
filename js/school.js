'use strict';
// ───── 첫 장면: 별마루 초등학교 ───── 비 오는 날, 혼자 남은 청소 당번. 거울을 지나 이 세계로 온다 (docs/chapter4.md)
// 예전 저장으로 이어 하는 사람은 4장 첫머리에 꿈으로 겪는다 (flags.dream)
Object.assign(SPEAK,{나래:()=>'narae'});Object.assign(PITCH,{나래:1.45});
const atSchool=()=>!!M&&M.id==='school';
const WISH=['내일이 안 왔으면 좋겠다.','혼자 있기 싫다.','딱 하루만, 웃고 싶다.'];
const sJobs=()=>['sBoard','sWin','sBin'].filter(k=>G.S.flags[k]).length;
MAPS.school=()=>{const m=newMap(20,14),F=G.S.flags;m.name='별마루 초등학교';m.bgm='school';m.floor=[11,19];
 paint(m,'block',0,0,20,2);paint(m,'block',0,8,20,2);paint(m,'block',0,13,20,1);for(const x of[0,19])paint(m,'block',x,0,1,14);for(const x of[14,15])for(const y of[8,9])m.block[y*20+x]=0;
 const sp=(x,y,w,run)=>m.spots.push({x,y,w,h:1,run});
 for(const y of[3,5])for(const x of[4,6,8,10,12]){paint(m,'block',x,y,1,1);sp(x,y,1,()=>x===8&&y===5?myDesk():x===10&&y===5?naraeDesk():say('',pick(['책상 속에 우유갑이 들어 있다. 날짜는... 안 보는 게 좋겠다.','책상에 낙서가 있다. "이 자리 주인은 천재"\n그 밑에 다른 글씨. "아님"','의자가 책상 위에 올라가 있다. 다들 집에 갔다.','지우개 가루가 산처럼 쌓여 있다. 누군가의 작품이다.'])));}
 paint(m,'block',2,7,1,1);sp(2,7,1,()=>job('sBin','쓰레기통을 비웠다. 맨 밑에 구겨진 종이가 있다.\n"나래 송별회. 하루한테는 비밀! (하루가 울까 봐)"','빈 쓰레기통이다.'));
 sp(5,1,7,()=>job('sBoard','칠판을 지웠다. 구석에 한 줄이 남았다.\n"내일: 나래 전학 가는 날"\n...이것만은 안 지워진다. 팔이 안 닿는 걸로 하자.','"내일: 나래 전학 가는 날"\n아직 남아 있다.'));
 sp(16,1,2,()=>job('sWin','창문을 닫았다. 빗소리가 멀어졌다.\n운동장에 큰 웅덩이가 생겼다. 하늘이 거꾸로 들어 있다.','비가 온다. 운동장이 호수 같다.'));
 sp(12,1,2,()=>say('','네 시 사십사 분.\n...아까도 네 시 사십사 분이었던 것 같은데.'));sp(1,3,1,()=>say('','시간표. 내일 1교시는 "체육"이다. 비가 오면 "자습".'));
 sp(8,9,3,()=>say('','복도 게시판. "우리 반 장래 희망"\n나래: 우주에서 제일 웃긴 사람\n하루: (빈칸)'));
 sp(17,9,2,()=>say('','숙직실이다. 문에 누렇게 바랜 쪽지가 붙어 있다.\n"잠깐 자리를 비웁니다. 금방 돌아오겠습니다. - 숙직 할아버지"\n먼지를 보니 "금방"이 아주 오래된 것 같다.'));
 sp(18,12,1,()=>say('','밖으로 나가는 문이다. 비가 쏟아진다. 우산이 없다.'));paint(m,'block',18,12,1,1);
 sp(2,9,4,()=>F.sStar?mirrorScene():say('','커다란 거울이다. 옛날 졸업생들이 선물했다고 한다.\n(아직 청소가 안 끝났다.)'));
 if(F.sStar)m.boss={id:'lumi',x:1,y:1,hide:1,zone:[1,10,5,3],run:mirrorScene};
 m.ground=drawSchool;m.sky=()=>{g.fillStyle='rgba(30,40,90,.2)';g.fillRect(0,0,640,480);};return m;};
async function job(k,t,t2){const F=G.S.flags;if(F[k])return say('',t2);F[k]=1;sfx('ok');await say('',t);const n=sJobs();if(n===3&&!F.sStar)await say('','청소 끝. ...이제 집에 가면 된다.\n내 책상에 두고 온 게 있다.');}
async function naraeDesk(){const F=G.S.flags;await say('','나래의 책상이다. 서랍이 텅 비었다. 벌써 다 챙겼나 보다.');if(F.sNote)return say('','"왜 요즘 안 웃어?"');F.sNote=1;await say('','서랍 맨 안쪽에 쪽지가 있다.');await say('나래','하루야! 너 요즘 왜 안 웃어?\n내가 전학 가서 그래? 나 때문이면 나도 안 웃을 거야.\n(거짓말. 나는 못 참아.)');await say('나래','추신. 네 필통에 붙인 눈사람 떼지 마.\n걔 여왕이야. 삐지면 무서워.');}
async function myDesk(){const F=G.S.flags;if(F.sStar)return say('','빈 책상이다. 종이별 병은 가방에 넣었다.');await say('','내 책상이다. 종이별이 가득 든 유리병이 있다.\n천 개를 접으면 소원 하나. 구백구십구 개까지 접었다.');if(sJobs()<3)return say('',`마지막 하나는 청소를 끝내고 접자. (${sJobs()}/3)\n칠판, 창문, 쓰레기통.`);
 await say('','별 안에는 한 줄씩 말을 적었다. 아무한테도 안 한 말.\n"내일은 누가 말 걸어 주면 좋겠다." "안 울고 싶다."\n"나를 잊지 말아 줘."');await say('','마지막 종이. 뭐라고 적을까?');
 F.wish=await choose(WISH.map(w=>({label:w})),{x:130,y:190,w:380,cancel:false});sfx('ok');await foldStar();F.sStar=1;await say('','천 개.');await say('','소원이 이루어지는 소리는 안 났다. 빗소리만 났다.');await say('','...집에 가자. 복도로 나가면 된다.');M.boss={id:'lumi',x:1,y:1,hide:1,zone:[1,10,5,3],run:mirrorScene};}
// 종이별 접기: 확인을 여섯 번 누른다
const foldStar=()=>layer({t:0,n:0,k:0,update(){this.t++;if(this.k>0)this.k--;if(this.n<6){if(hit.ok&&this.t>14){this.n++;this.k=12;sfx('move',1+this.n*.1);if(this.n===6){this.t=0;sfx('secret');}}}else if(this.t>90)this.close();},draw(){g.fillStyle='rgba(6,6,20,.86)';g.fillRect(0,0,640,480);const n=this.n;g.save();g.translate(320,200);g.rotate(n*.6-this.k*.05);if(n<6){const w=230-n*34,h=30+n*7;g.fillStyle='#ffe9a8';g.fillRect(-w/2,-h/2,w,h);g.fillStyle='#e8c060';for(let i=0;i<n;i++)g.fillRect(-w/2+w*(i+1)/(n+1),-h/2,3,h);g.fillStyle='#8a6a3a';if(n<2)for(let i=0;i<7;i++)g.fillRect(-w/2+16+i*26,-3,18,3);}else{glow(0,0,120,'255,226,120',.6);star(0,0,46,'#ffe27a');star(0,0,24,'#fff6d0');}g.restore();if(n<6)text('확인을 눌러 접는다',320,330,{align:'center',small:1,color:'#ffe27a'});}});
function drawSchool(cx,cy,ghost){const X=x=>x*TS-cx,Y=y=>y*TS-cy,R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(X(x),Y(y),w*TS,h*TS);},F=G.S.flags;R('#0c0b1c',-4,-4,28,24);
 // 교실과 복도 바닥
 R('#b98552',1,2,18,6);for(let i=0;i<12;i++)R('rgba(70,36,20,.22)',1,2+i*.5,18,.05);for(let i=0;i<40;i++)R('rgba(70,36,20,.2)',1+(i*7)%18,2+(i%12)*.5,.05,.5);R('#8f93a8',1,10,18,3);for(let y=0;y<3;y++)for(let x=0;x<18;x++)if((x+y)%2)R('rgba(255,255,255,.1)',1+x,10+y,1,1);
 for(const y of[8,9])R('#b98552',14,y,2,1);
 // 벽
 R('#e9dcc0',1,0,18,1.75);R('#8a5c3c',1,1.7,18,.3);R('#d9ccb4',1,8.15,13,1.55);R('#d9ccb4',16,8.15,3,1.55);R('#6f7a94',1,9.7,13,.3);R('#6f7a94',16,9.7,3,.3);R('#5a4034',1,7.95,13,.22);R('#5a4034',16,7.95,3,.22);
 // 칠판, 시계, 창문
 R('#6b4630',4.9,.2,7.2,1.35);R('#2f5d4a',5,.3,7,1.1);if(!F.sBoard){g.strokeStyle='rgba(240,250,240,.55)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(X(5.4+i),Y(.6+i%2*.2));g.lineTo(X(6+i),Y(.65+i%3*.1));g.stroke();}}text('내일: 나래 전학',X(8.4),Y(1.02),{small:1,color:'#e8f4e8'});
 g.fillStyle='#fff';g.beginPath();g.arc(X(13),Y(.8),19,0,7);g.fill();g.strokeStyle='#4a3a44';g.lineWidth=4;g.stroke();g.lineWidth=3;const hand=(a,l)=>{g.beginPath();g.moveTo(X(13),Y(.8));g.lineTo(X(13)+Math.sin(a)*l,Y(.8)-Math.cos(a)*l);g.stroke();};hand(4.733/12*6.283,9);hand(44/60*6.283,14);
 for(const w of[16]){R('#6b4630',w-.1,.15,2.2,1.4);R('#5b7598',w,.25,2,1.2);g.save();g.beginPath();g.rect(X(w),Y(.25),2*TS,1.2*TS);g.clip();g.fillStyle='rgba(210,230,255,.6)';for(let i=0;i<16;i++)g.fillRect(X(w)+(i*37)%96,Y(.25)+(G.t*5+i*29)%64-8,2,9);g.restore();if(!F.sWin){R('#e9dcc0',w+.95,.25,.1,1.2);}else R('#6b4630',w+.95,.25,.1,1.2);}
 R('#fff8e4',1.15,2.3,.5,.9);
 // 책상과 의자
 for(const y of[3,5])for(const x of[4,6,8,10,12]){const me=y===5&&(x===8||x===10);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(X(x)+2,Y(y)+38,46,8);R('#7a4e30',x+.08,y+.55,.12,.38);R('#7a4e30',x+.8,y+.55,.12,.38);R('#d9a464',x,y+.15,1,.45);R('#f0c284',x,y+.15,1,.1);if(!me){R('#8a96ac',x+.24,y-.16,.5,.34);R('#c4ccd8',x+.24,y-.16,.5,.08);}if(me&&x===8&&!F.sStar){g.fillStyle='rgba(200,230,255,.5)';g.fillRect(X(x)+14,Y(y)-14,20,30);g.fillStyle='#c98a4a';g.fillRect(X(x)+13,Y(y)-18,22,5);for(let i=0;i<9;i++)star(X(x)+18+(i%3)*6,Y(y)-6+(i/3|0)*7,4,['#ffe27a','#ff9fb8','#9fdcff'][i%3]);glow(X(x)+24,Y(y),34+Math.sin(G.t/18)*5,'255,226,120',.4);}}
 R('#5a7a9a',2.15,7.1,.7,.8);R('#7fa0c0',2.1,7.05,.8,.16);
 // 복도: 큰 거울, 게시판, 숙직실, 나가는 문
 R('#a8794a',1.9,8.2,4.2,1.5);R('#33507e',2,8.3,4,1.3);g.save();g.beginPath();g.rect(X(2),Y(8.3),4*TS,1.3*TS);g.clip();const q=g.createLinearGradient(X(2),0,X(6),0);q.addColorStop(0,'#26406c');q.addColorStop(.5,'#5a86ba');q.addColorStop(1,'#26406c');g.fillStyle=q;g.fillRect(X(2),Y(8.3),4*TS,1.3*TS);if(!ghost&&P.y>9.2*TS&&P.x<7*TS)actor('hero',M.smile?0:P.dir===1?0:P.dir===0?1:P.dir,0,P.x-cx,Y(8.45)+Math.max(0,(P.y-10*TS)*.1),Z,{alpha:.75});g.fillStyle='rgba(255,255,255,.12)';g.fillRect(X(2.6),Y(8.2),20,80);g.restore();
 R('#7a5a3a',8,8.35,3,1.15);R('#c9a26a',8.08,8.42,2.84,1);for(let i=0;i<8;i++)R(['#fff4d0','#d0ecff','#ffd8dc','#dcf4d0'][i%4],8.2+i%4*.68,8.5+(i/4|0)*.44,.5,.36);
 R('#5a4034',17,8.2,1.4,1.8);R('#fff2b8',17.45,8.6,.5,.4);R('#7ab0d8',18.1,11.9,.85,1.05);R('#5a4034',18.05,11.85,.1,1.15);}
async function schoolStart(){await wait(30);await say('','비 오는 날. 오후 네 시 사십사 분.\n다들 집에 갔다. 청소 당번은 두 명인데, 한 명은 이제 안 온다.');await say('','칠판, 창문, 쓰레기통. 세 가지만 하면 끝이다.\n...빨리 끝내고 싶지 않다. 오늘이 끝나면 내일이 오니까.');}
// 거울 앞
async function mirrorScene(){const F=G.S.flags;delete M.boss;P.dir=1;P.x=3.5*TS;P.y=10.3*TS;P.trail=P.trail.map(()=>[P.x,P.y,1]);await say('','커다란 거울. 그 앞에서 걸음을 멈췄다.\n거울 속의 하루도 멈췄다.');await say('','웃는 연습을 해 본다. ...안 된다.\n입꼬리가 무겁다.');bgm(null);await wait(50);
 await layer({t:0,update(){if(++this.t===130)sfx('spirit',.6);if(this.t>210&&hit.ok)this.close();},draw(){const t=this.t,a=clamp(t/40,0,1);g.fillStyle=`rgba(5,8,24,${a})`;g.fillRect(0,0,640,480);g.globalAlpha=a;const s=9,x=320-72;g.fillStyle='#a8794a';g.fillRect(150,34,340,300);g.fillStyle='#24406c';g.fillRect(162,46,316,276);glow(320,180,170,'120,170,255',.4);actor('hero',0,0,x,110,s);if(t>130){g.fillStyle='#8a2c3a';g.fillRect(x+61,110+90,24,9);g.fillStyle='#fff';g.fillRect(x+63,110+90,20,4);}g.globalAlpha=1;if(t>60)text(t<130?'거울 속의 내가, 나를 보고 있다.':'거울 속의 내가, 먼저 웃었다.',320,374,{align:'center',color:t<130?'#cfe0ff':'#fff'});if(t>210)text('확인',600,440,{small:1,align:'right',color:'#8fb4e8'});}});
 await say('','"......"');await say('하루','좋겠다.');await say('하루','나도 그렇게, 딱 하루만.');await say('','손을 뻗었다. 거울이 물처럼 차가웠다.');sfx('whoosh',.4);G.shake=16;G.flash=1.4;await starSpill();F.school=1;
 if(F.dream){delete F.dream;return ch4Wake();}G.fade=1;await say('','얼마나 지났을까. 젖은 발소리가 들렸다.');await say('촌장','...얘야. 이 밤중에 흠뻑 젖어서는.\n이름이 뭐니?');await say('아이','하루...');await say('촌장','하루? 하루라. 좋은 이름이구나.\n...그런데 넌, 왜 그렇게 활짝 웃고 있니?');await wait(40);await say('','그 뒤로 몇 해가 흘렀다.\n별마루 마을의 하루는, 그날 전의 일을 하나도 기억하지 못한다.');await legendScene();enterMap('village',12,12,0);await fadeTo(0,40);await introScene();}
// 천 개의 별이 어둠 속으로 쏟아진다
const starSpill=()=>layer({t:0,update(){if(++this.t%9===0&&this.t<150)sfx('graze',.8+Math.random()*.6);if(this.t>300)this.close();},draw(){const t=this.t;g.fillStyle='#04030c';g.fillRect(0,0,640,480);for(let i=0;i<220;i++){const b=(i*7)%110,k=t-b;if(k<0)continue;const a=i*2.4,v=1+i%7*.5,x=320+Math.cos(a)*k*v,y=150+Math.sin(a)*k*v*.6+k*k*.006;if(y>500)continue;star(x,y,3+i%4+Math.sin(k/6+i),['#ffe27a','#ff9fb8','#9fdcff','#fff'][i%4]);}g.save();g.translate(320,150+Math.min(150,t*.6));g.rotate(t*.012);const s=Math.max(.5,5-t*.016);actor('hero',0,0,-8*s,-8*s,s,{alpha:clamp(1.3-t/230,0,1)});g.restore();if(t>90)text('천 개의 별이, 어둠 속으로 쏟아졌다.',320,400,{align:'center',color:`rgba(255,240,200,${clamp((t-90)/40,0,1)*clamp((300-t)/30,0,1)})`});}});
