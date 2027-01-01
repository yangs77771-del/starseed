'use strict';
// ───── 숫자와 글은 모두 이 파일에서 고친다 ─────
const JOBS={
 novice:{name:'초보자',img:'hero',desc:'아직 무엇이든 될 수 있다.',hp:1,atk:1,mag:1,def:0},
 warrior:{name:'전사',img:'warrior',desc:'체력 +25% 공격 +20% 방어 +3',hp:1.25,atk:1.2,mag:.9,def:3},
 mage:{name:'마법사',img:'mage',desc:'마력 +45%. 강력한 광역 마법!',hp:1,atk:.85,mag:1.45,def:0},
 rogue:{name:'도적',img:'rogue',desc:'치명타 25%, 회피할 때 빨라진다.',hp:1.05,atk:1.1,mag:1,def:1,crit:.25,speed:1.2},
};
// type: phys(공격력) mag(마력) heal buff / tp: TP 소모 / pts: 배우는 점수 / job: weapon=무기 전용, book=몬스터가 떨어뜨림
const SKILLS={
 bash:{name:'힘껏 치기',job:'novice',lv:1,pts:1,tp:20,type:'phys',pow:1.8,target:'enemy',fx:'cutx',desc:'있는 힘껏 때린다.'},
 aid:{name:'응급처치',job:'novice',lv:1,pts:1,tp:24,type:'heal',pow:.35,target:'ally',desc:'한 명의 체력을 회복한다.'},
 quake:{name:'대지 가르기',job:'warrior',lv:3,pts:2,tp:36,type:'phys',pow:1.6,target:'all',fx:'spike',desc:'적 전체를 공격한다.'},
 wall:{name:'철벽',job:'warrior',lv:3,pts:1,tp:24,type:'buff',buff:'wall',target:'party',desc:'이번 턴 모두가 받는 피해 -60%.'},
 rage:{name:'분노의 일격',job:'warrior',lv:5,pts:3,tp:52,type:'phys',pow:3.8,target:'enemy',fx:'cutx',desc:'온 힘을 실은 필살 일격.'},
 dragon:{name:'회오리 참격',job:'warrior',lv:9,pts:3,tp:60,type:'phys',pow:3,target:'all',fx:'circle',desc:'적 전체를 크게 휩쓴다.'},
 fire:{name:'화염구',job:'mage',lv:3,pts:1,tp:28,type:'mag',pow:2.1,target:'enemy',fx:'boom',desc:'불덩이를 던진다.'},
 ice:{name:'얼음 안개',job:'mage',lv:3,pts:2,tp:32,type:'mag',pow:1.5,target:'enemy',fx:'ice',slow:true,desc:'공격하고, 다음 탄막을 느리게.'},
 storm:{name:'번개 폭풍',job:'mage',lv:5,pts:3,tp:54,type:'mag',pow:2.3,target:'all',fx:'thunder',desc:'적 전체에 번개를 내린다.'},
 meteor:{name:'별똥별',job:'mage',lv:9,pts:3,tp:70,type:'mag',pow:4.2,target:'enemy',fx:'boom',desc:'하늘에서 별을 떨어뜨린다.'},
 flurry:{name:'연속 베기',job:'rogue',lv:3,pts:1,tp:28,type:'phys',pow:.68,hits:3,target:'enemy',fx:'cut',desc:'빠르게 세 번 벤다.'},
 poison:{name:'독 바르기',job:'rogue',lv:3,pts:2,tp:26,type:'phys',pow:.8,target:'enemy',fx:'cut',poison:3,desc:'3턴 동안 독 피해를 준다.'},
 shadow:{name:'그림자 걸음',job:'rogue',lv:5,pts:2,tp:22,type:'buff',buff:'shadow',target:'party',desc:'다음 탄막에서 몸이 작아진다.'},
 thousand:{name:'달빛 난무',awkName:'달빛 난사',lastName:'개기월식',job:'rogue',lv:9,pts:3,tp:62,type:'phys',pow:.68,hits:6,target:'enemy',fx:'curve',desc:'달빛 속에서 여섯 번 벤다.'},
 // 몬스터가 떨어뜨리는 스킬북
 fang:{name:'독니 찌르기',job:'book',from:'스르륵이',lv:1,pts:1,tp:24,type:'phys',pow:1.8,target:'enemy',fx:'claw',poison:2,desc:'찌르고 2턴 동안 중독시킨다.'},
 wisp:{name:'도깨비불',job:'book',from:'화르르',lv:1,pts:1,tp:30,type:'mag',pow:1.2,hits:2,target:'all',fx:'flam',desc:'적 전체를 두 번 태운다.'},
 stare:{name:'얼음 눈빛',job:'book',from:'깜빡이',lv:1,pts:1,tp:26,type:'mag',pow:2,target:'enemy',fx:'ice',slow:true,desc:'얼려서 다음 탄막을 느리게.'},
 // 무기 스킬 (무기를 들면 바로 쓸 수 있다)
 w_sword:{name:'베어 가르기',job:'weapon',tp:16,type:'phys',pow:1.5,target:'enemy',fx:'curve',desc:'기본에 충실한 한 번 베기.'},
 w_club:{name:'말랑 강타',job:'weapon',tp:22,type:'phys',pow:1.6,target:'enemy',fx:'boom',slow:true,desc:'충격으로 다음 탄막을 느리게.'},
 w_sai:{name:'쌍송곳',job:'weapon',tp:20,type:'phys',pow:.95,hits:2,target:'enemy',fx:'claw',desc:'날카롭게 두 번 찌른다.'},
 w_wand:{name:'포자 구름',job:'weapon',tp:28,type:'mag',pow:1.1,target:'all',fx:'water',poison:2,desc:'적 전체를 공격하고 중독시킨다.'},
 w_lance:{name:'꿰뚫는 이빨',job:'weapon',tp:28,type:'phys',pow:2.2,target:'enemy',fx:'claw',pierce:1,desc:'방어를 무시하고 꿰뚫는다.'},
 w_axe:{name:'불꽃 찍기',job:'weapon',tp:32,type:'phys',pow:1.45,target:'all',fx:'flam',desc:'불붙은 도끼로 적 전체를 벤다.'},
 w_katana:{name:'번개 발도',job:'weapon',tp:34,type:'phys',pow:.95,hits:3,target:'enemy',fx:'thunder',desc:'번개처럼 세 번 벤다.'},
 w_book:{name:'푸른 불 낭독',job:'weapon',tp:34,type:'mag',pow:1.9,target:'all',fx:'flam',desc:'책에서 푸른 불이 쏟아진다.'},
 w_big:{name:'하늘 쪼개기',job:'weapon',tp:44,type:'phys',pow:3.1,target:'enemy',fx:'spike',desc:'커다란 검을 내리꽂는다.'},
 w_dummy:{name:'만 번째 베기',job:'weapon',tp:44,type:'phys',pow:.62,hits:5,target:'enemy',fx:'cutx',desc:'만 번 연습한 한 동작을 다섯 번.'},
 w_star:{name:'별씨앗의 노래',job:'weapon',tp:48,type:'phys',pow:2.3,target:'all',fx:'spark',desc:'모든 적에게 별빛이 쏟아진다.'},
 // 루미의 스킬
 light:{name:'치유의 빛',job:'lumi',lv:1,tp:28,type:'heal',pow:.45,target:'ally',desc:'동료 한 명을 크게 회복한다.'},
 star:{name:'별빛 화살',job:'lumi',lv:1,tp:24,type:'mag',pow:1.8,target:'enemy',fx:'spark',desc:'별빛으로 적을 꿰뚫는다.'},
 lull:{name:'자장가',job:'lumi',lv:1,tp:34,type:'mercy',pow:30,target:'enemy',desc:'적의 마음을 달랜다. (반복하면 효과 감소)'},
 prayer:{name:'모두의 기도',job:'lumi',lv:8,tp:52,type:'heal',pow:.3,down:.5,target:'party',desc:'모두의 체력을 회복한다. 쓰러진 동료는 절반만.'},
};
const MAX_SLOTS=5, MAX_RANK=3, AWAKEN_USES=50;
const MATS={jelly:'말랑 젤리',wing:'파닥 날개',cap:'점박이 갓',fang:'독니',paper:'붉은 등불 종이',bone:'단단한 뼈',ember:'푸른 불씨',lens:'수정 눈알',horn:'붉은 뿔',lily:'황금 연잎',plume:'붉은 깃털',tuft:'달빛 털',seed:'별조각'};
// atk/mag: 품질 100%·+0 기준 능력치. tier가 높을수록 강화 비용이 비싸다
const WEAPONS={
 stick:{name:'나뭇가지',tier:1,atk:1,mag:1,desc:'주운 것 치고는 쓸 만하다.'},
 sword:{name:'낡은 검',tier:1,atk:5,mag:2,skill:'w_sword',cost:40,mats:{jelly:2},desc:'누군가 오래 아껴 쓴 검.'},
 club:{name:'말랑 방망이',tier:1,atk:7,mag:1,skill:'w_club',cost:60,mats:{jelly:4,cap:1},desc:'때리는 쪽도 맞는 쪽도 말랑하다.'},
 sai:{name:'날개 송곳',tier:1,atk:6,mag:2,crit:.1,skill:'w_sai',cost:70,mats:{wing:4,jelly:1},desc:'가볍고 날카롭다. 치명타 +10%.'},
 wand:{name:'버섯 지팡이',tier:1,atk:2,mag:8,skill:'w_wand',cost:70,mats:{cap:4,wing:1},desc:'흔들면 포자가 날린다.'},
 lance:{name:'독니 창',tier:2,atk:14,mag:3,skill:'w_lance',cost:180,mats:{fang:5,lily:1},desc:'끝이 초록색으로 빛난다.'},
 axe:{name:'등불 도끼',tier:2,atk:13,mag:5,skill:'w_axe',cost:190,mats:{paper:5,bone:2},desc:'밤길을 밝히는 도끼.'},
 katana:{name:'뼈마디 칼',tier:2,atk:13,mag:4,crit:.12,skill:'w_katana',cost:200,mats:{bone:5,fang:2},desc:'빠르다. 치명타 +12%.'},
 book:{name:'불씨 마법서',tier:3,atk:5,mag:26,skill:'w_book',cost:380,mats:{ember:6,lens:2},desc:'읽을수록 따뜻해진다.'},
 big:{name:'붉은뿔 대검',tier:3,atk:27,mag:4,skill:'w_big',cost:400,mats:{horn:6,lens:1,plume:1},desc:'무겁다. 정말 무겁다.'},
 star:{name:'별씨앗 검',tier:4,atk:36,mag:30,crit:.08,skill:'w_star',cost:900,mats:{seed:1,tuft:1,plume:1,ember:4},desc:'별의 노래가 들리는 전설의 검.'},
};
// 강화 성공 확률(%). +5부터 실패하면 절반 확률로 한 단계 떨어진다
const GOLD=.6; // 전투와 상자에서 나오는 골드 전체 배율
const ENH=[100,95,90,85,75,65,55,47,40,33,27,22,17,13,10],ENH_MUL=1.07;
// 히든 보스 보상은 "두 챕터 뒤 상점 물건"보다 살짝 좋게 맞춘다 (상점 최고 무기 공격력 기준: 1장 27, 2장 42, 3장 60 → 1장 히든 62)
WEAPONS.dummy={name:'천 년 목검',tier:4,atk:54,mag:50,crit:.12,skill:'w_dummy',desc:'천 년을 휘둘러 반들반들하다.'};
const enhCost=w=>Math.round(WEAPONS[w.id].tier*(12+w.enh*9));
const ITEMS={
 bread:{name:'갓 구운 빵',price:15,heal:45,desc:'체력 45 회복.'},
 stew:{name:'버섯 스튜',price:45,heal:120,desc:'체력 120 회복.'},
 candy:{name:'별사탕',price:30,tp:40,desc:'전투 중 TP 40 회복.'},
 feather:{name:'부활의 깃털',price:60,revive:.5,live:.3,desc:'쓰러졌으면 체력 절반으로 부활, 아니면 30% 회복.',need:'lumi'},
 talis:{name:'부활의 부적',ch:2,price:800,max:3,revive:1,live:.7,desc:'쓰러졌으면 체력 가득 부활, 아니면 70% 회복. 전투마다 3번.'},
 ward:{name:'강화 보호권',price:50,ward:1,desc:'강화에 실패해도 단계가 안 떨어진다.'},
};
// 허수에게 진 횟수(재도전 횟수)에 따라 조용히 약해진다: [횟수, 공격 배율, 체력 배율, 그 횟수가 된 순간의 대사]
// 숨은 보스는 5~20번 안에 깨지게: 처음에는 거의 그대로, 질수록 조금씩 [진 횟수, 공격, 체력]
const HIDE=[[20,.35,.35],[16,.5,.55],[13,.62,.68],[10,.73,.78],[7,.84,.88],[5,.91,.93],[3,.96,.97]];
const withSay=L=>[...new Set([...HIDE,...L].map(q=>q[0]))].sort((a,b)=>b-a).map(n=>{const e=HIDE.find(q=>n>=q[0])||[0,1,1],s=L.find(q=>q[0]===n);return[n,e[1],e[2],s?s[1]:''];});
const EASE=withSay([[20,'그래, 내가 졌다. 내가 졌어.'],[10,'너도 참 가지가지한다. 얼마나 재도전하는 거냐?'],[5,'야, 5번은 좀 심하지 않냐?'],[4,'또 왔냐?'],[3,'또 왔냐?'],[2,'또 왔냐?'],[1,'어디서 본 거 같은데...']]);
// 저장에 myEase 표시가 있을 때만: 6~9번은 공격 -40%, 체력 -30% (만든 사람 전용, 기본 게임에는 없다)
const easeOf=S=>{const n=S.flags.scareTry||0;return S.flags.myEase&&n>=6&&n<=9?[6,.6,.7,'']:EASE.find(q=>n>=q[0])||[0,1,1,''];};
const ACC_SLOTS=2; // 장신구 착용 칸
const GEAR={
 cloak:{name:'튼튼한 망토',price:90,def:3,desc:'모두의 방어 +3'},
 charm:{name:'달빛 부적',price:150,tp:20,desc:'TP 20을 갖고 전투 시작'},
 coat:{name:'허수의 누더기',secret:1,desc:'방어 +14, 체력 +20%, 맞은 뒤 무적이 길다'},
 brooch:{name:'별 브로치',price:220,desc:'루미의 공격·마력 +8',need:'lumi'},
};
const act=(name,mercy,text)=>({name,mercy,text});
// moods: 보스의 기분. 기분에 맞는 행동(right)만 마음이 크게 열린다
const ENEMIES={
 // 튜토리얼. tutor: 턴마다 스승이 하나씩 가르쳐 준다
 dummy:{name:'연습 더미',img:'dummy',sheet:[40,46,4,3.2],sp:18,hp:150,atk:9,def:2,exp:10,gold:10,tutor:1,pats:['strawdrop'],look:'도장의 연습 더미. 등에 작은 글씨가 있다.\n"형님처럼 천 년은 버티겠습니다."',say:['......하나.','......둘.','(형은 백만까지 센다던데.)'],
  acts:[act('먼지 털어 주기',55,'하루는 더미의 먼지를 톡톡 털었다.\n기분 탓일까? 조금 웃은 것 같다.'),act('고맙다고 하기',45,'"연습 상대 해 줘서 고마워."\n더미가 숫자 세는 걸 깜빡했다.'),act('놀리기',-20,'"지푸라기 빠졌대요~"\n더미가 시무룩해졌다.')]},
 slime:{name:'말랑이',img:'slime',hp:66,atk:13,def:1,exp:9,gold:12,drop:'jelly',pats:['drops','bounce'],look:'말랑말랑하다. 사실 안아 주면 좋아한다.',say:['(출렁...)','(말랑?)','(찰싹찰싹)'],
  acts:[act('콕콕 찌르기',40,'하루는 말랑이를 콕콕 찔렀다.\n말랑이가 간지러워한다!'),act('안아 주기',60,'하루는 말랑이를 꼭 안았다.\n조금 축축하지만, 행복해 보인다.'),act('겁주기',-20,'하루가 무서운 표정을 지었다.\n말랑이가 더 딱딱해졌다...')]},
 bat:{name:'파닥이',img:'bat',hp:58,atk:15,def:0,exp:11,gold:14,fly:true,drop:'wing',pats:['swoop','sonar'],look:'시끄러운 걸 싫어하지만 자기가 제일 시끄럽다.',say:['끼익!','파닥파닥!','조용히 좀 해!'],
  acts:[act('쉿! 하기',55,'하루는 손가락을 입에 댔다.\n파닥이가 처음으로 이해받은 표정을 짓는다.'),act('같이 파닥이기',45,'하루가 열심히 팔을 파닥였다.\n날지는 못했지만 분위기는 좋다.'),act('소리 지르기',-20,'"으아아아!"\n파닥이가 귀를 막고 화를 낸다.')]},
 mushroom:{name:'포자돌이',img:'mushroom',hp:98,atk:16,def:2,exp:14,gold:18,drop:'cap',pats:['spores','burst'],look:'자기 모자 무늬를 아주 자랑스러워한다.',say:['내 모자 어때?','에취! 포자!','버섯버섯.'],
  acts:[act('모자 칭찬',60,'"그 모자, 정말 멋지다!"\n포자돌이의 얼굴이 모자만큼 빨개졌다.'),act('물 주기',40,'하루는 물을 조금 뿌려 주었다.\n포자돌이가 2mm 자랐다.'),act('요리 얘기',-30,'"버섯 스튜 맛있는데..."\n포자돌이가 충격을 받았다!')]},
 snake:{name:'스르륵이',img:'snake',hp:138,atk:20,def:4,exp:22,gold:24,drop:'fang',book:'fang',pats:['slither','fangs'],look:'머리에 쓴 항아리가 자기 집이라고 우긴다.',say:['스르르...','내 집 건드리지 마!','쉬익!'],
  acts:[act('집 칭찬',55,'"항아리 집, 아늑해 보인다!"\n스르륵이가 으쓱거린다.'),act('피리 불기',45,'하루는 풀피리를 불었다. 삑사리가 났다.\n그래도 스르륵이는 춤을 춘다.'),act('뚜껑 덮기',-30,'항아리 뚜껑을 덮으려 했다!\n스르륵이가 화를 낸다.')]},
 lantern:{name:'홍등이',img:'lantern',hp:150,atk:21,def:3,exp:24,gold:26,drop:'paper',pats:['embers','lamps'],look:'아무도 없는 마을의 밤을 아직도 밝히고 있다.',say:['어두우면 안 돼...','불조심!','화르륵!'],
  acts:[act('고맙다고 하기',60,'"마을을 지켜 줘서 고마워."\n홍등이의 불빛이 따뜻해졌다.'),act('심지 다듬기',40,'하루는 조심조심 심지를 다듬었다.\n불꽃이 예쁘게 선다.'),act('후 불기',-40,'후우...!\n홍등이가 기겁한다!')]},
 lizard:{name:'뼈마뱀',img:'lizard',hp:165,atk:22,def:5,exp:26,gold:28,drop:'bone',pats:['bones','boomer'],look:'해골 가면을 벗으면 부끄러움을 탄다.',say:['무섭지? 무섭지!','달그락!','가면 아니거든!'],
  acts:[act('무서워하는 척',55,'"으악! 해골이다!"\n뼈마뱀이 아주 뿌듯해한다.'),act('뼈 던져 주기',45,'하루는 뼈다귀를 던졌다.\n뼈마뱀이 신나게 물어 왔다.'),act('가면 벗기기',-30,'가면에 손을 뻗었다!\n뼈마뱀이 얼굴을 가리고 화낸다.')]},
 spirit:{name:'화르르',img:'spirit',hp:205,atk:27,def:6,exp:36,gold:36,fly:true,drop:'ember',book:'wisp',pats:['wisps','ringin'],look:'유적을 떠도는 도깨비불. 혼자 있는 걸 무서워한다.',say:['두고 가지 마...','화르르...','춥지 않아?'],
  acts:[act('옆에 앉기',55,'하루는 조용히 옆에 앉았다.\n화르르의 불꽃이 편안해졌다.'),act('손 쬐기',45,'"아, 따뜻하다!"\n화르르가 기뻐서 커졌다.'),act('물 뿌리기',-40,'촤악!\n화르르가 지지직 소리를 낸다!')]},
 eye:{name:'깜빡이',img:'eye',hp:190,atk:28,def:5,exp:38,gold:38,fly:true,drop:'lens',book:'stare',pats:['laser','gaze'],look:'눈싸움에서 져 본 적이 없다. 눈꺼풀이 작다.',say:['움직이지 마.','뚫어져라...','다 보인다.'],
  acts:[act('눈싸움 하기',55,'......\n하루가 졌다. 깜빡이는 하루가 마음에 든 것 같다.'),act('안약 넣어 주기',45,'또옥.\n깜빡이가 10년 만에 촉촉해졌다.'),act('눈 찌르기',-50,'콕!\n절대 하면 안 되는 일이었다!')]},
 skull:{name:'뿔딱이',img:'skull',hp:240,atk:29,def:8,exp:42,gold:42,drop:'horn',pats:['skulls','spin'],look:'무서운 척하는 유적 경비원. 퇴근하고 싶어 한다.',say:['출입 금지!','퇴근은 언제...','딱딱딱!'],
  acts:[act('수고 인사',55,'"늦게까지 고생 많으세요."\n뿔딱이의 눈가가 촉촉하다.'),act('교대해 주기',45,'하루가 잠깐 대신 서 있었다.\n뿔딱이가 기지개를 켰다.'),act('야근 얘기',-40,'"오늘도 야근이죠?"\n뿔딱이의 뿔에서 불이 난다!')]},
 // ── 보스 ──
 frog:{name:'문지기 꿀꺽이',img:'frog',sheet:[40,40,5,4.6],hp:430,atk:17,def:3,exp:60,gold:90,boss:true,help:1,drop:'lily',pats:['tongue','fr_croak','fr_leap'],look:'숲 끝의 문지기. 기분이 자주 바뀐다.\n지금 무슨 말을 하는지 잘 들어 보자.',
  moods:[{say:['개굴~ 내 노래 어때?','라라라 개굴~'],right:'노래 칭찬'},{say:['배가 꼬르륵거린다굴.','뭐 맛있는 거 없굴?'],right:'간식 건네기'},{say:['하아암. 심심하다굴.','아무도 안 놀아 준다굴.'],right:'수수께끼 내기'}],
  acts:[act('노래 칭찬',15,'"목소리가 정말 좋다!"\n꿀꺽이의 볼이 빨개졌다.'),act('간식 건네기',15,'하루는 주머니 속 과자를 건넸다.\n꿀꺽이가 꿀꺽 삼켰다.'),act('수수께끼 내기',15,'"개구리가 제일 싫어하는 신발은?"\n"...?" "장화!" 꿀꺽이가 뒤집어졌다.')]},
 lumi:{name:'수상한 소녀',img:'lumi',hp:620,atk:20,def:4,exp:80,gold:0,boss:true,help:1,pats:['stars','moonbeam','starburst','spiral'],look:'별빛 마법을 쓰는 여자아이.\n하루를 별씨앗 도둑으로 착각하고 있다!',
  moods:[{say:['거짓말! 안 속아!','도둑이 다 그렇게 말해!'],right:'증거 보여주기'},{say:['가, 가까이 오지 마!','무기 들고 있잖아...!'],right:'무기 내려놓기'},{say:['우리 마을 별등도 꺼졌어...','돌려줘... 제발.'],right:'마을 얘기 하기'}],
  acts:[act('증거 보여주기',16,'하루는 텅 빈 주머니를 뒤집어 보였다.\n소녀가 멈칫한다.'),act('무기 내려놓기',16,'하루는 무기를 바닥에 내려놓았다.\n소녀의 손이 떨린다.'),act('마을 얘기 하기',16,'"우리 마을 별등도 꺼졌어."\n소녀의 눈이 커졌다.')]},
 tengu:{name:'바람지기 붉은날개',img:'tengu',sheet:[82,82,6,3.4],hp:1500,atk:31,def:9,exp:200,gold:260,boss:true,help:1,drop:'plume',pats:['tg_gust','wind','tg_tornado','orbit'],look:'별지기 유적을 천 년 동안 지켜 온 텐구.\n자존심이 세지만 외로움도 탄다.',
  moods:[{say:['감히 고개를 들다니!','나를 누구로 아느냐!'],right:'정중히 인사'},{say:['바람이 좋구나! 하하!','더 높이! 더 빠르게!'],right:'바람 타기'},{say:['천 년... 무엇을 위해...','별은 왜 떠났을까.'],right:'사명 묻기'}],
  acts:[act('정중히 인사',13,'두 사람은 허리 숙여 인사했다.\n붉은날개가 헛기침을 한다.'),act('바람 타기',13,'바람에 몸을 맡기고 빙글 돌았다!\n붉은날개가 웃음을 참는다.'),act('사명 묻기',13,'"무엇을 지키고 있나요?"\n붉은날개가 먼 하늘을 본다.')]},
 boss:{name:'달빛 대장 쿵쿵이',img:'boss',sheet:[60,60,6,3.6],hp:2900,atk:54,def:10,exp:300,gold:300,boss:true,scale:12,help:1,drop:'tuft',pats:['leaves','claws','bm_moon','bm_jump'],pats2:['quakes','bm_jump','bellystar','claws','bm_moon'],look:'숲의 대장. 별씨앗을 삼킨 뒤로 한숨도 못 잤다.\n체력이 절반 아래로 떨어지면 화를 낸다!',
  moods:[{say:['크르릉! 건드리지 마!','쿵! 쿵! 쿵!'],right:'등 토닥이기'},{say:['딱 한 입만 먹었는데...','아무도 내 말을 안 들어...'],right:'이야기 듣기'},{say:['하아암... 졸려...','눈이... 감기는데... 눈부셔...'],right:'그늘 만들기'}],
  acts:[act('등 토닥이기',13,'하루는 쿵쿵이의 등을 토닥였다.\n거친 숨이 조금 가라앉는다.'),act('이야기 듣기',13,'"별이 예뻐서... 한 입만 먹었는데..."\n쿵쿵이는 조금 후회하는 것 같다.'),act('그늘 만들기',13,'망토를 펼쳐 별빛을 가려 주었다.\n쿵쿵이의 눈이 스르르 감긴다.')]},
 // 1장 히든 보스. scale: 상대 레벨이 13을 넘으면 같이 세진다 / learn: 바로 전 턴에 쓴 스킬을 또 쓰면 외워서 덜 아프고, 회복을 자주 하면 반만 찬다 / eats: 음식을 뺏어 먹는다 / pats2: 체력 절반 이하
 scare:{name:'허수',img:'scare',sheet:[56,60,4,4],hp:3700,atk:96,def:12,exp:600,gold:500,boss:true,scale:13,grow:[.035,.014,.055],learn:1,eats:1,pats:['drill','straws','echo','buttons','crows'],pats2:['myturn','echo','straws','drill','buttons','crows'],look:'천 년 동안 혼자 연습한 허수아비.\n같은 스킬을 연달아 쓰면 외우고, 음식은 뺏어 먹는다!',
  moods:[{say:['내 턴이다! 드디어 내 턴이야!','천 년을 기다린 내 차례라고!'],right:'차례 양보하기'},{say:['맞기만 해서 속이 다 비었어.','지푸라기가... 자꾸 빠져...'],right:'지푸라기 채우기'},{say:['"내일 또 올게." 그랬는데.','내일이 36만 번이나 지났어.'],right:'오늘 왔다고 하기'},{say:['...구십구만 팔천이백 하나...','하나! 둘! 자세가 틀렸어!'],right:'같이 세어 주기'}],
  acts:[act('차례 양보하기',9,'"먼저 하세요." 하루가 한 걸음 물러섰다.\n허수가 어쩔 줄 몰라 한다.'),act('지푸라기 채우기',9,'하루는 빠진 지푸라기를 꾹꾹 채웠다.\n허수가 간지러워한다.'),act('오늘 왔다고 하기',9,'"늦어서 미안. 오늘 왔어."\n단추 눈이 조금 흔들린다.'),act('같이 세어 주기',9,'"하나, 둘, 셋!" 구령이 처음으로 겹쳤다.\n허수의 자세가 더 멋있어졌다.')]},
 shade:{name:'별그림자',img:'shade',sheet:[50,50,5,4.2],filter:'hue-rotate(60deg) saturate(1.6) brightness(.85)',hp:2100,atk:33,def:8,exp:300,gold:0,boss:true,help:1,drop:'seed',pats:['sh_river','sh_hands','pull','sh_drift'],look:'별씨앗이 쌓아 온 외로움이 모습을 얻었다.\n도와달라고 말하는 법을 모른다.',
  moods:[{say:['아무도... 날 보지 않아.','혼자야. 늘 혼자야.'],right:'손 내밀기'},{say:['어두워... 너무 어두워...','빛은 어디로 갔지?'],right:'빛 비추기'},{say:['나는... 누구였지?','이름이... 기억나지 않아.'],right:'이름 불러주기'}],
  acts:[act('손 내밀기',12,'하루는 말없이 손을 내밀었다.\n그림자가 머뭇거린다.'),act('빛 비추기',12,'루미의 별빛이 그림자를 감쌌다.\n어둠이 조금 옅어진다.'),act('이름 불러주기',12,'"별씨앗! 넌 우리 마을의 별이야!"\n그림자 속에서 무언가 반짝인다.')]},
};
const expNext=lv=>12+lv*8+Math.max(0,lv-5)*6;
const MAX_LV=40;
