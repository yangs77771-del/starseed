'use strict';
// ───── 3장 숫자와 글 (루미 혼자 60~90%) ─────
IMG2.push(...'drop minnow axo wetlamp shellin mharu mharu_face mdori mdori_face jjaeng jjaeng_face lighthouse boat'.split(' '));
// 루미 혼자인 동안: 체력 배율, 턴마다 차는 TP / 지팡이 마력과 턴마다 TP / 각성 마력 배율 / 별등 켜기 / 거울 빛
const LUMI3={hp:1.5,tp:15,staff:50,staffTp:8,awake:1.25,lampMag:1.3,lampHeal:.07,echo:.5};
// need: 이 표시가 있어야 배운다, until: 이 표시가 생기면 사라진다
SKILLS.star.until='starlit';
Object.assign(SKILLS,{
 star2:{name:'별빛 화살',job:'lumi',lv:1,need:'starlit',tp:24,type:'mag',pow:2.4,target:'enemy',fx:'spark',desc:'눈부신 별빛으로 적을 꿰뚫는다.'},
 rain:{name:'유성우',job:'lumi',lv:1,need:'starlit',tp:40,type:'mag',pow:1.2,hits:3,target:'all',fx:'spark',desc:'별을 세 번 쏟아붓는다. 적 전체 공격.'},
 lamp:{name:'별등 켜기',job:'lumi',lv:1,need:'starlit',tp:24,type:'buff',buff:'lampOn',target:'party',desc:'3턴 동안 마법 피해 +30%, 턴마다 체력 7% 회복.'},
 echo:{name:'거울 빛',job:'lumi',lv:1,need:'starlit',tp:20,type:'buff',buff:'echoOn',target:'party',desc:'다음 공격 마법이 한 번 더 나간다. (두 번째는 절반)'},
 milky:{name:'은하수',job:'lumi',lv:1,need:'starlit',tp:60,type:'mag',pow:4.9,target:'enemy',fx:'boom',desc:'하늘의 강을 통째로 쏟는 필살기.'},
});
Object.assign(MATS,{tear:'참은 눈물',fin:'물빛 지느러미',echoes:'되비친 조각',wick:'젖은 심지',spiral:'숨 쉬는 소라',glassy:'굳은 물 조각',sunny:'천 년 햇살'});
GEAR.lantern={name:'정체불명의 등불',secret:1,save:3,desc:'쓰러질 공격을 전투마다 3번 체력 1로 버틴다. 바닥에 닳은 이름이...'};
Object.assign(ENEMIES,{
 // ── 물 아래 달무리 마을 ──
 drop:{name:'참은눈물',img:'drop',hp:230,atk:50,def:8,exp:44,gold:40,drop:'tear',pats:['tears','puddle'],look:'누가 꾹 참아서 떨어지지 못한 눈물.\n언제 떨어져도 되는지 몰라서 둥글게 뭉쳤다.',say:['안 울어. 안 운다고.','또르르...','꾸욱...'],
  acts:[act('울어도 된다고 하기',55,'"울어도 돼. 아무도 안 놀려."\n참은눈물이 부들부들 떨다가 조금 흘렀다.'),act('손수건 내밀기',45,'하루가 손수건을 내밀었다.\n참은눈물이 손수건을 이불처럼 덮는다.'),act('뚝! 하기',-40,'"뚝!"\n참은눈물이 더 단단하게 뭉쳤다!')]},
 minnow:{name:'글썽이',img:'minnow',hp:600,atk:66,def:16,exp:70,gold:70,drop:'fin',pats:['school','leap'],look:'눈이 큰 물고기. 눈물이 고인 건지 원래 물속이라 그런 건지\n자기도 모른다.',say:['안 울었어. 물이야.','뻐끔... 훌쩍.','눈에 물 들어갔어.'],
  acts:[act('눈싸움 하기',55,'한참을 마주 봤다. 글썽이가 먼저 웃었다.\n눈꺼풀이 없는데 어떻게 졌지?'),act('같이 뻐끔거리기',45,'뻐끔. 뻐끔뻐끔.\n무슨 말인지 모르지만 통한 것 같다.'),act('울었냐고 묻기',-35,'"너 울었지?"\n"아니거든!!" 글썽이가 첨벙거린다.')]},
 axo:{name:'되비침이',img:'axo',hp:660,atk:68,def:17,exp:74,gold:72,drop:'echoes',pats:['afterimg','mirrorshot'],look:'본 것을 그대로 따라 한다.\n혼자 있을 때는 아무것도 안 한다. 따라 할 게 없어서.',say:['...하루가 아니고 루미?','루미가 아니고 하루?','따라 하지 마. 따라 하지 마.'],
  acts:[act('춤추기',55,'하루가 빙글 돌았다. 되비침이도 빙글 돌았다.\n처음으로 자기 마음대로 한 바퀴 더 돌았다!'),act('가위바위보',45,'비겼다. 비겼다. 또 비겼다.\n열두 번째에 되비침이가 몰래 가위를 냈다.'),act('화난 척하기',-40,'하루가 인상을 썼다.\n되비침이도 인상을 쓴다. 진심으로.')]},
 // ── 등대 가는 길 ──
 wetlamp:{name:'젖은등',img:'wetlamp',hp:760,atk:72,def:18,exp:82,gold:80,drop:'wick',pats:['coldfan','bluebars'],look:'불이 꺼진 등. 켜 달라고 말하고 싶은데\n말하려고 하면 물이 들어온다.',say:['켜... 꼬르륵.','춥다... 어둡다...','보글보글.'],
  acts:[act('심지 말려 주기',55,'하루가 심지를 호호 불었다.\n아주 작은 불꽃이 깜빡, 하고 인사했다.'),act('같이 어둠 보기',45,'둘이 가만히 어둠을 봤다.\n눈이 익숙해지니 생각보다 안 무섭다.'),act('흔들어 보기',-40,'찰랑찰랑.\n젖은등이 어지러워서 화를 낸다!')]},
 shellin:{name:'소라숨이',img:'shellin',hp:880,atk:70,def:24,exp:84,gold:84,drop:'spiral',pats:['bubbles','undertow'],look:'껍데기 속에 옛날 파도 소리를 모은다.\n제일 아끼는 건 "다녀올게" 하는 목소리다.',say:['쉿. 듣는 중이야.','쏴아아...','누가 부르는 소리 났어?'],
  acts:[act('소라에 귀 대기',55,'쏴아아... 멀리서 누가 웃는 소리가 들린다.\n소라숨이가 조금 더 크게 들려준다.'),act('노래 불러 주기',45,'하루가 짧은 노래를 불렀다.\n소라숨이가 얼른 껍데기에 담는다.'),act('똑똑 두드리기',-35,'똑똑똑.\n소라숨이가 집에 없는 척한다. 화난 채로.')]},
 // ── 보스: 물에 비친 하루와 도리 (1 대 2) ── duo: 둘 다 있을 때 함께 쓰는 공격
 mharu:{name:'비친 하루',img:'mharu',one:1,hp:3500,atk:112,def:20,exp:300,gold:300,boss:true,help:1,duo:['duo_cross','duo_ring','duo_tag','duo_doubt'],pats:['h_slash','h_dash','duo_doubt'],look:'물에 비친 하루. 진짜 하루는 이렇게 차갑게 말하지 않는다.\n루미가 제일 무서워하는 말만 골라서 한다.',
  moods:[{say:['...혼자서는 아무것도 못 하잖아.','내가 없으면 넌 울기만 해.'],right:'진짜는 안 그런다고 하기'},{say:['또 잠들 거잖아.','이번에도 불, 꺼뜨릴 거잖아.'],right:'등불 보여 주기'},{say:['나 이제 안 올 거야.','"갈래" 같은 말, 그냥 한 거야.'],right:'약속 떠올리기'}],
  acts:[act('진짜는 안 그런다고 하기',17,'"진짜 하루는 그런 말 안 해!"\n비친 얼굴에 물결이 인다.'),act('등불 보여 주기',17,'루미가 등을 번쩍 들었다. "봐, 켜져 있잖아!"\n차가운 얼굴에 따뜻한 빛이 비친다.'),act('약속 떠올리기',17,'"0.1초 만에 갈래라고 했단 말이야!"\n비친 하루가 처음으로 눈을 피했다.')]},
 mdori:{name:'비친 도리',img:'mdori',one:1,hp:3900,atk:108,def:24,exp:300,gold:300,boss:true,help:1,drop:'glassy',duo:['duo_cross','duo_ring','duo_tag','duo_doubt'],pats:['lids','ricochet','duo_doubt'],look:'물에 비친 도리. 농담을 하나도 안 한다.\n그래서 하나도 안 닮았다.',
  moods:[{say:['네가 또 잠들면 어떡해?','우리도 안 돌아오면 어떡해?'],right:'등불 보여 주기'},{say:['사실 네가 귀찮았어.','웃는 거, 다 가짜잖아.'],right:'진짜는 안 그런다고 하기'},{say:['숨바꼭질은 끝났어.','아무도 널 안 찾아.'],right:'약속 떠올리기'}],
  acts:[act('진짜는 안 그런다고 하기',17,'"진짜 도리는 거짓말할 때 코를 긁어!"\n비친 도리가 코로 가던 손을 멈췄다.'),act('등불 보여 주기',17,'"졸리면 도리가 깨워 준댔어. 꼬치로 콕콕 찔러서!"\n비친 도리의 입꼬리가 흔들린다.'),act('약속 떠올리기',17,'"이번 술래는 너희야. 꼭 찾으러 올 거야."\n물결이 크게 일렁인다.')]},
 // ── 보스: 쨍쨍이 ── 한 대도 안 맞고 이기면 등불을 준다
 jjaeng:{name:'쨍쨍이',img:'jjaeng',sheet:[76,76,4,3],sp:14,hp:9200,atk:100,def:22,exp:700,gold:900,boss:true,help:1,re:[1,1],drop:'sunny',pats:['jj_rays','jj_flares','jj_clear','jj_smile','jj_noon','jj_shade'],pats2:['jj_shade','jj_rays','jj_clear','jj_noon','jj_flares','jj_smile'],look:'늘맑음 마을 촌장. 천 년째 맑음!\n너무 오래 웃어서 다른 얼굴을 잊어버렸다.',
  moods:[{say:['오늘도 맑음! 내일도 맑음!','구름? 그런 거 몰라! 맑음!'],right:'그늘 만들어 주기'},{say:['비 오면 다들 울잖아!','비는 안 돼! 비만은 안 돼!'],right:'우산 펴기'},{say:['웃어! 웃으면 안 아파!','울면 안 돼! 다시 웃어 봐!'],right:'조금만 운다고 하기'}],
  acts:[act('그늘 만들어 주기',9,'루미가 두 팔을 벌려 작은 그늘을 만들었다.\n"...어? 시원하다." 쨍쨍이가 놀랐다.'),act('우산 펴기',9,'루미가 우산을 폈다. "비 와도 괜찮아. 같이 쓰면 돼."\n쨍쨍이의 빛이 조금 부드러워졌다.'),act('조금만 운다고 하기',9,'"조금만 울고, 다시 웃을게. 그래도 되지?"\n쨍쨍이의 웃는 입이 잠깐 떨렸다.')]},
});
