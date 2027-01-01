'use strict';
// ───── 선물 ───── 만든 사람이 치트 창에서 링크를 만들어 보내면, 받은 사람이 저장에 한 번만 넣을 수 있다
const JOBWEP={warrior:'big',mage:'book',rogue:'katana'};
const giveWep=(id,enh)=>{const S=G.S,w=S.weps.find(w=>w.id===id);if(w){w.q=100;w.enh=Math.max(w.enh,enh);}else S.weps.push({id,q:100,enh});return WEAPONS[id].name+' +'+enh;};
const addAll=(o,ks,n)=>{for(const k of ks)o[k]=(o[k]||0)+n;};
const ADJ=['xl','xm','xu'],adjKeep=S=>{if(!S.adj)S.adj={lv:S.lv,pts:S.pts,moon:S.moon||0};};
const GIFTS={
 lv:['레벨 +5',S=>{const n=Math.min(5,MAX_LV-S.lv);S.lv+=n;S.pts+=n*2;return`레벨 +${n}, 스킬 점수 +${n*2}`;}],
 wp:['직업 무기 +10',S=>giveWep(JOBWEP[S.job]||'big',10)],
 mk:['천 년 목검 +5',()=>giveWep('dummy',5)],
 it:['회복 아이템 10개씩',S=>{addAll(S.items,['bread','stew','candy','feather'],10);return'빵, 스튜, 별사탕, 부활의 깃털 10개씩';}],
 rv:['부활의 부적 5개',S=>{addAll(S.items,['talis'],5);return'부활의 부적 5개 (쓰러진 동료를 체력 가득 살린다)';}],
 wd:['강화 보호권 20개',S=>{addAll(S.items,['ward'],20);return'강화 보호권 20개';}],
 mt:['재료 30개씩',S=>{addAll(S.mats,Object.keys(MATS),30);return'모든 재료 30개씩';}],
 aw:['달빛 난사 (달빛 난무 각성)',()=>giveMoon(1)],
 mx:[SKILLS.thousand.lastName+' (최종 각성)',()=>giveMoon(2)],
 nh:['노히트 기록 (허수, 꽝이)',S=>{S.nh={...S.nh,scare:1,gacha:1};giveMoon(1);return'허수와 꽝이 노히트 기록';}],
 nm:['노히트 기록 (미루)',S=>{S.nh={...S.nh,miru:1};return'미루 노히트 기록';}],
 nq:['노히트 기록 (눈의 여왕)',S=>{S.nh={...S.nh,hid4:1};return'눈의 여왕 노히트 기록';}],
 sp:['스킬 점수 +10',S=>{S.pts+=10;return'스킬 점수 10점';}],
 br:['그냥 빵 하나',S=>{addAll(S.items,['bread'],1);return'그냥 빵 하나';}],
 gd:['골드 +5000',S=>{S.gold+=5000;return'골드 5000';}],
 // 아래 셋은 만든 사람이 저장을 고쳐 주는 것 (소매넣기로만). 처음 값을 적어 두었다가 되돌릴 수 있다
 xl:['레벨을 3장 평균(22)으로 내리기',S=>{adjKeep(S);const n=Math.max(0,S.lv-22);S.lv-=n;S.exp=0;S.pts=Math.max(0,S.pts-n*2);return'레벨이 '+S.lv+'(으)로 바뀌었다';}],
 xm:['개기월식 지우기',S=>{adjKeep(S);S.moon=Math.min(1,S.moon||0);delete S.moonUse;return'개기월식 스킬이 사라졌다';}],
 xu:['레벨과 개기월식 되돌리기',S=>{const q=S.adj;if(!q)return'되돌릴 것이 없다';S.lv=Math.max(S.lv,q.lv);S.pts=Math.max(S.pts,q.pts);S.moon=Math.max(S.moon||0,q.moon);delete S.adj;return'레벨과 스킬이 원래대로 돌아왔다';}],
 ln:['정체불명의 등불',()=>{gain('lantern');return'정체불명의 등불 (쓰러질 공격을 전투마다 3번 버틴다)';}],
 ac:['장신구 꾸러미',()=>{for(const k of['cloak','charm','brooch'])gain(k);return'튼튼한 망토, 달빛 부적, 별 브로치';}],
};
const giftMake=ks=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>(b%36).toString(36)).join('')+'-'+ks.join('.');
const giftLink=code=>'https://yangs77771-del.github.io/starseed/?gift='+code;
// 링크나 코드에서 아는 선물만 꺼낸다. 모르는 것이 하나라도 있으면 받지 않는다
function giftRead(t){const m=/(?:^|gift=|\s)([a-z0-9]{8})-([a-z]{2}(?:\.[a-z]{2}){0,15})(?:$|[\s&#])/.exec(String(t).trim());if(!m)return null;const ks=m[2].split('.');return ks.every(k=>Object.hasOwn(GIFTS,k))&&!(/gift=/.test(t)&&ks.some(k=>ADJ.includes(k)))?{id:m[1],ks,code:m[1]+'-'+m[2]}:null;}
const giftBox=v=>{try{if(v===undefined)return localStorage.getItem('starseed_gift');v?localStorage.setItem('starseed_gift',v):localStorage.removeItem('starseed_gift');}catch(e){}return null;};
async function giftOpen(f){const S=G.S,got=S.flags.gifts||[];if(got.includes(f.id)){giftBox('');return say('','이미 받은 선물이다.');}
 sfx('secret');await say('','선물이 도착했다!\n'+f.ks.map(k=>GIFTS[k][0]).join(', '));const c=await choose([{label:'받는다'},{label:'나중에'}],{x:210,y:200,w:220});if(c!==0)return;
 S.flags.gifts=[...got,f.id].slice(-200);const L=f.ks.map(k=>GIFTS[k][1](S));healAll();giftBox('');save();sfx('level');G.flash=1;for(let i=0;i<L.length;i+=2)await say('',L.slice(i,i+2).join('\n')+' 받았다!');
 if(f.ks.some(k=>k==='wp'||k==='mk'))await say('','새 무기는 메뉴의 "무기"에서 바꿔 들자.');}
const giftPaste=()=>codeBox('받은 선물 링크를 여기에 붙여 넣으세요.','',[['받기',(t,p,end)=>{const f=giftRead(t.value);if(!f){p.textContent='선물 링크가 맞지 않아요. 처음부터 끝까지 다 복사했는지 봐 주세요.';return;}end(f);}],['닫기',(t,p,end)=>end()]]);
const giftMenu=async()=>{const f=await giftPaste();if(f)await giftOpen(f);};
// 링크로 들어오면 기억해 두었다가, 게임을 시작해 걸어 다닐 때 한 번 물어본다
{const f=giftRead(location.search.slice(1).split('&').find(s=>s.startsWith('gift='))||'');if(f){giftBox(f.code);const q=location.search.slice(1).split('&').filter(s=>!s.startsWith('gift=')).join('&');try{history.replaceState(null,'',location.pathname+(q?'?'+q:''));}catch(e){}}
 let asked=null;const tick0=tick;tick=function(){tick0();if(G.t%30||G.scene!=='world'||!G.S||asked===G.S||G.busy||G.layers.length||!G.S.flags.intro||!M)return;const f=giftRead(giftBox()||'');if(!f)return;asked=G.S;script(()=>giftOpen(f));};}
