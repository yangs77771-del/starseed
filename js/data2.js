'use strict';
// ───── 2장의 숫자와 글 ─────
const IMG2='dori dori_face mom mom_face fisher fisher_face bard bard_face guest guest_face gran gran_face tea tea_face kappa flutter maskcoon mouse octo owl debt mung mung_face gmung gmung_face ink ink_face scale scale_face gacha gacha_face gachaoff jar lid b_coin fish frog_j tengu_a boss_j ink_a seori_a'.split(' ');
Object.assign(SKILLS,{
 // 도리의 스킬 (탱커)
 taunt:{name:'여기 봐라!',job:'dori',lv:1,tp:14,type:'buff',buff:'taunt',target:'party',desc:'이번 턴의 공격을 도리가 전부 대신 맞는다. (피해 -25%)'},
 lid:{name:'솥뚜껑 막기',job:'dori',lv:1,tp:24,type:'buff',buff:'lid',target:'party',desc:'이번 턴 모두가 받는 피해 -45%.'},
 revenge:{name:'되돌려주기',job:'dori',lv:1,tp:22,type:'phys',pow:1.1,revenge:2,top:10,target:'enemy',fx:'boom',desc:'지난 턴에 도리가 맞은 피해의 2배를 더해 때린다.'},
 steal:{name:'슬쩍',job:'dori',lv:1,tp:12,type:'steal',target:'enemy',desc:'전리품을 훔친다. 가끔 "자신감"을 훔쳐 공격력을 낮춘다.'},
 behind:{name:'모두 내 뒤로!',job:'dori',lv:18,tp:42,type:'buff',buff:'behind',target:'party',desc:'도발과 솥뚜껑 막기를 한꺼번에 한다.'},
 // 2장 무기 스킬
 w_rod:{name:'대어 낚기',job:'weapon',tp:26,type:'phys',pow:2.0,target:'enemy',fx:'water',slow:true,desc:'낚아채고, 다음 탄막을 느리게.'},
 w_plume:{name:'밤깃 춤',job:'weapon',tp:36,type:'phys',pow:.85,hits:4,target:'enemy',fx:'curve',desc:'소리 없이 네 번 찌른다.'},
 w_hammer:{name:'외상 독촉',job:'weapon',tp:40,type:'phys',pow:1.9,target:'all',fx:'boom',desc:'밀린 외상값만큼 쾅! 적 전체 공격.'},
 w_brush:{name:'먹빛 파도',job:'weapon',tp:40,type:'mag',pow:2.2,target:'all',fx:'water',poison:2,desc:'적 전체를 먹물로 덮고 중독시킨다.'},
 w_lampspear:{name:'등불 꿰기',job:'weapon',tp:44,type:'phys',pow:3.0,target:'enemy',fx:'flam',pierce:1,desc:'방어를 무시하는 등불 창 찌르기.'},
 w_duo:{name:'해와 달',job:'weapon',tp:46,type:'phys',pow:1.75,hits:2,target:'enemy',fx:'flam',desc:'뜨겁게 한 번, 차갑게 한 번.'},
 w_twin:{name:'천둥니 연격',job:'weapon',tp:38,type:'phys',pow:.8,hits:5,target:'enemy',fx:'thunder',desc:'이빨처럼 다섯 번 물어뜯는다.'},
 w_moonaxe:{name:'달무리 찍기',job:'weapon',tp:46,type:'phys',pow:2.3,target:'all',fx:'spike',slow:true,desc:'적 전체를 찍고 다음 탄막을 느리게.'},
 w_lampstar:{name:'온 마을의 등불',job:'weapon',tp:52,type:'phys',pow:2.8,target:'all',fx:'spark',desc:'모든 등불이 한꺼번에 쏟아진다.'},
 w_zero:{name:'잭팟',job:'weapon',tp:44,type:'phys',pow:2.2,jackpot:1,target:'enemy',fx:'spark',desc:'룰렛으로 위력이 정해진다. (0.5배 ~ 2배)'},
});
Object.assign(MATS,{shell:'물빛 접시 조각',dust:'나비 가루',mask:'금 간 가면',coin:'구멍 난 동전',inkd:'먹물 방울',quill:'부엉이 깃',bill:'외상 장부 조각',weight:'황금 추',pearl:'먹물 진주',goldfur:'황금 털',lampseed:'그믐 불씨'});
Object.assign(WEAPONS,{
 rod:{name:'월척 낚싯대',ch:2,tier:4,atk:33,mag:8,skill:'w_rod',cost:700,mats:{shell:5,dust:2},desc:'가끔 진짜로 물고기가 딸려 온다.'},
 plume:{name:'밤깃 검',ch:2,tier:4,atk:33,mag:14,crit:.15,skill:'w_plume',cost:800,mats:{quill:5,dust:2},desc:'휘둘러도 소리가 안 난다. 치명타 +15%.'},
 hammer:{name:'외상 망치',ch:2,tier:4,atk:38,mag:5,skill:'w_hammer',cost:820,mats:{coin:6,mask:3},desc:'"갚으세요"라고 새겨져 있다.'},
 brush:{name:'먹물 붓',ch:2,tier:4,atk:10,mag:40,skill:'w_brush',cost:820,mats:{inkd:6,bill:2},desc:'한 획에 바다가 들어 있다.'},
 lampspear:{name:'등불지기 창',ch:2,tier:5,atk:42,mag:34,skill:'w_lampspear',cost:1600,mats:{weight:1,pearl:1,bill:4,mask:4},desc:'천 년 동안 등불을 켜던 창.'},
 // 합성으로만 만든다
 twin:{name:'천둥 이빨',ch:2,tier:4,atk:39,mag:10,crit:.22,skill:'w_twin',fuse:['katana','lance'],price:600,desc:'뼈마디 칼과 독니 창을 합쳤다. 치명타 +22%.'},
 moonaxe:{name:'달무리 도끼',ch:2,tier:4,atk:41,mag:14,skill:'w_moonaxe',fuse:['axe','club'],price:600,desc:'등불 도끼와 말랑 방망이를 합쳤다.'},
 duo:{name:'쌍둥이 대검',ch:2,tier:5,atk:42,mag:38,skill:'w_duo',fuse:['big','book'],price:900,desc:'붉은뿔 대검과 불씨 마법서를 합쳤다.'},
 lampstar:{name:'온누리 별등검',ch:2,tier:5,atk:52,mag:48,crit:.1,skill:'w_lampstar',fuse:['star','lampspear'],price:2000,desc:'별씨앗 검과 등불지기 창을 합쳤다.'},
 // 히든 보스 보상 (4장 상점 최고보다 살짝 좋다)
 zero:{name:'0% 검',tier:5,atk:87,mag:80,crit:.25,safe:1,skill:'w_zero',desc:'강화에 실패해도 절대 안 떨어진다. 치명타 +25%.'},
});
Object.assign(ITEMS,{
 skewer:{name:'야시장 꼬치',ch:2,price:90,heal:220,desc:'체력 220 회복.'},
 dango:{name:'삼색 경단',ch:2,price:130,heal:130,party:1,desc:'모두의 체력 130 회복.'},
 tonic:{name:'반짝 사이다',ch:2,price:90,tp:80,desc:'전투 중 TP 80 회복.'},
});
GEAR.coat.def=14;
Object.assign(GEAR,{
 apron:{name:'두꺼운 앞치마',ch:2,price:600,def:8,desc:'모두의 방어 +8'},
 bell:{name:'행운의 방울',ch:2,price:650,crit:.08,desc:'모두의 치명타 +8%'},
 ribbon:{name:'1등 리본',secret:1,def:20,desc:'방어 +20, 전투마다 한 번 쓰러질 공격을 버틴다'},
});
Object.assign(ENEMIES,{
 // ── 고갯길 ──
 kappa:{name:'갓파돌이',img:'kappa',hp:330,atk:41,def:10,exp:36,gold:46,drop:'shell',pats:['plates','splash'],look:'머리 접시의 물이 쏟아질까 봐 절대 고개를 안 숙인다.',say:['물 쏟아진다!','인사는 안 해!','찰랑찰랑...'],
  acts:[act('물 채워 주기',55,'하루는 접시에 물을 가득 채웠다.\n갓파돌이가 감격해서 찰랑거린다.'),act('같이 균형 잡기',45,'하루가 머리에 돌을 얹고 섰다.\n갓파돌이가 고수를 알아본다.'),act('고개 숙여 인사',-30,'하루가 꾸벅 인사했다.\n따라 숙이던 갓파돌이의 물이 쏟아졌다!')]},
 flutter:{name:'나풀이',img:'flutter',hp:285,atk:39,def:8,exp:34,gold:44,fly:true,drop:'dust',pats:['powder','flit'],look:'자기 날개 무늬가 매일 바뀐다고 믿는다.',say:['오늘 무늬 봤어?','나풀나풀~','바람이 부른다...'],
  acts:[act('무늬 알아보기',55,'"어제랑 다르네!"\n나풀이가 세 바퀴를 돌았다.'),act('꽃 흔들기',45,'하루가 들꽃을 흔들었다.\n나풀이가 살포시 앉았다.'),act('채집통 꺼내기',-40,'딸깍.\n나풀이의 눈빛이 달라졌다!')]},
 // ── 야시장 ──
 maskcoon:{name:'가면너구리',img:'maskcoon',hp:430,atk:46,def:12,exp:44,gold:60,drop:'mask',pats:['masks','clones'],look:'가면 밑에 또 가면이 있다. 그 밑에도 있다.',say:['내가 누구게?','진짜는 나야!','가면 세일!'],
  acts:[act('가면 맞히기',55,'"넌... 여우 가면을 쓴 너구리!"\n정답이다. 가면너구리가 박수를 친다.'),act('가면 써 보기',45,'하루가 가면을 썼다.\n가면너구리가 자기인 줄 알고 인사한다.'),act('꼬리 지적하기',-30,'"꼬리 다 보여."\n가면너구리가 상처받았다.')]},
 mouse:{name:'동전쥐',img:'mouse',hp:370,atk:47,def:10,exp:42,gold:75,drop:'coin',pats:['coinrow','scurry'],look:'동전을 물고 있어서 발음이 샌다.',say:['내 동저니야!','짤랑!','한 푼만 춥쇼~'],
  acts:[act('동전 튕겨 주기',55,'팅!\n동전쥐가 공중에서 멋지게 받아 물었다.'),act('같이 세기',45,'"하나, 두울, 세엣..."\n둘 다 열둘에서 까먹었다.'),act('가짜라고 하기',-40,'"그거 가짜 같은데?"\n동전쥐가 이를 드러낸다!')]},
 octo:{name:'등불문어',img:'octo',hp:470,atk:47,def:12,exp:46,gold:64,drop:'inkd',pats:['inkshot','tentacle'],look:'등불 여덟 개를 혼자 든다. 하나쯤 들어 줬으면 한다.',say:['무거워...','꾸물꾸물','손이 모자라!'],
  acts:[act('등불 들어 주기',55,'하루는 등불 하나를 받아 들었다.\n등불문어가 어깨를 돌린다. 어깨가 어디지?'),act('악수하기',45,'악수, 악수, 악수... 여덟 번 했다.\n친해진 기분이다.'),act('문어 꼬치 얘기',-50,'"저쪽 문어 꼬치 맛있던데."\n공기가 얼어붙었다!')]},
 // ── 기억 창고 ──
 owl:{name:'부엉이 경비',img:'owl',hp:560,atk:60,def:14,exp:56,gold:74,fly:true,drop:'quill',pats:['owlswoop','hush'],look:'천 년째 야간 근무. 낮이 뭔지 까먹었다.',say:['부엉. 정숙!','움직이면 다 보인다.','누구냐, 부엉.'],
  acts:[act('조용히 하기',55,'......\n부엉이 경비가 만족스럽게 고개를 끄덕였다. 한 바퀴.'),act('낮 얘기 들려주기',45,'"낮에는 하늘이 파래."\n부엉이 경비가 눈을 동그랗게 떴다.'),act('손뼉 치기',-40,'짝!\n"정숙!!" 제일 큰 소리가 났다.')]},
 debt:{name:'외상 유령',img:'debt',hp:510,atk:61,def:12,exp:58,gold:30,fly:true,drop:'bill',pats:['bills','boo'],look:'외상값을 못 갚아서 못 떠나는 유령. 얼마였는지는 잊었다.',say:['달아 두세요...','이자가... 이자가...','다음 달엔 꼭...'],
  acts:[act('빚 없다고 하기',55,'"장부 봤는데, 다 갚았던데?"\n유령이 천 년 만에 숨을 내쉬었다.'),act('영수증 써 주기',45,'하루는 삐뚤빼뚤 영수증을 썼다.\n유령이 소중히 접어 넣는다.'),act('이자 얘기',-40,'"이자는요?"\n유령이 비명을 지른다!')]},
 // ── 보스 ──
 scale:{name:'저울이',img:'scale',sheet:[60,58,4,3.9],sp:16,hp:3000,atk:46,def:13,exp:230,gold:350,boss:true,help:1,drop:'weight',pats:['sc_weigh','pancoins','sc_ox','tilt'],look:'전당포 저울. 거짓말을 못 하고, 농담도 못 한다.\n자기 무게는 한 번도 재 본 적이 없다.',
  moods:[{say:['무게가 안 맞습니다. 거짓말이죠?','0.3그램의 허세가 측정됩니다.'],right:'솔직히 말하기'},{say:['아무도 저한테는 안 물어봅니다.','제 무게요? ...글쎄요.'],right:'저울이 무게 재 주기'},{say:['균형. 균형이 중요합니다.','왼쪽이... 아니, 오른쪽이...'],right:'같이 중심 잡기'}],
  acts:[act('솔직히 말하기',14,'"사실... 좀 무서워요."\n바늘이 정확히 가운데 멈췄다.'),act('저울이 무게 재 주기',14,'하루는 저울이를 번쩍 들었다. "생각보다 가볍네!"\n저울이의 접시가 달그락거린다.'),act('같이 중심 잡기',14,'하루가 양팔을 벌리고 섰다.\n둘 다 수평이다. 완벽하다.')]},
 dori:{name:'도리',img:'dori',one:1,hp:1900,atk:44,def:12,exp:210,gold:0,boss:true,pats:['pots','dr_cups','lids','smoke'],look:'너구리 가면을 쓴 야시장 심부름꾼. 무기 도둑.\n농담을 멈추면 무슨 생각을 하는지 알 수 없다.',
  moods:[{say:['잡아 봐, 잡아 봐!','메롱! 여기까지 왔어?'],right:'모르는 척하기'},{say:['...왜 안 화내?','보통은 소리부터 지르던데.'],right:'이름 물어보기'},{say:['이거 진짜 좋은 무기다!','비싸게 팔 수 있겠는데~'],right:'무기 얘기 하기'}],
  acts:[act('모르는 척하기',15,'하루는 먼 산을 봤다.\n"...야, 나 여기 있는데?" 도리가 초조해한다.'),act('이름 물어보기',15,'"너, 이름이 뭐야?"\n"...도리. 그런 거 물어본 사람 처음이야."'),act('무기 얘기 하기',15,'하루는 그 무기를 어떻게 만들었는지 이야기했다.\n도리가 무기를 고쳐 쥔다. 조심스럽게.')]},
 ink:{name:'창고지기 먹물이',img:'ink',sheet:[76,79,4,3.1],hp:4700,atk:82,def:15,exp:330,gold:480,boss:true,help:1,ink:1,drop:'pearl',pats:['ink_arms','letters','ink_brush','inkrain','blackout'],look:'손님 이름을 지우는 문어. 지운 이름은 전부 외운다.\n먹물로 메뉴 글자를 가린다!',
  moods:[{say:['이름이 뭐였더라. 지워야지.','이름은 짐이야. 내려놔.'],right:'이름 크게 외치기'},{say:['손이 여덟 개라도 모자라!','선반이 끝이 없어... 끝이...'],right:'정리 도와주기'},{say:['찾으러 온 손님은 처음인데.','맡긴 걸 기억하는 손님은 없어.'],right:'병 보여 달라고 하기'}],
  acts:[act('이름 크게 외치기',12,'"하루! 루미! 도리!"\n먹물이가 저도 모르게 받아 적었다.'),act('정리 도와주기',12,'셋이서 병을 줄 맞춰 세웠다.\n먹물이의 다리 네 개가 쉬고 있다.'),act('병 보여 달라고 하기',12,'"정말 찾으러 온 거예요?"\n먹물이가 병을 조심스럽게 내려놓는다.')]},
 mung:{name:'주인 뭉치',img:'mung',sheet:[76,72,4,3],sp:15,hp:5600,atk:72,def:17,exp:360,gold:900,boss:true,help:1,drop:'goldfur',pats:['stamps','mg_lines','mg_lanterns','mg_abacus'],look:'그믐 야시장의 주인. 계산은 1원도 안 틀린다.\n장부 맨 앞장을 절대 보여 주지 않는다.',
  moods:[{say:['계약은 계약이다.','도장까지 찍었잖나, 손님.'],right:'장부 같이 보기'},{say:['등불은 꺼지면 안 된다.','하나라도 꺼지면... 안 돼.'],right:'약속 물어보기'},{say:['장사가 어디 쉬운 줄 아나.','허리가... 아이고, 허리가...'],right:'어깨 주무르기'}],
  acts:[act('장부 같이 보기',12,'셋이 머리를 맞대고 장부를 봤다.\n"...여긴 왜 비어 있어요?" 뭉치가 장부를 덮는다.'),act('약속 물어보기',12,'"누구랑 약속했어요?"\n뭉치의 도장이 허공에서 멈췄다.'),act('어깨 주무르기',12,'도리가 뭉치의 어깨를 두드렸다.\n"...네 녀석, 손이 맵구나." 싫지 않은 눈치다.')]},
 gmung:{name:'그믐 뭉치',img:'gmung',sheet:[96,84,4,2.7],sp:14,hp:7000,atk:80,def:17,exp:450,gold:0,boss:true,help:1,drop:'lampseed',pats:['gm_jars','gm_turn','memory','gm_shrink','gm_split'],look:'주인 없는 기억 천 년 치에 삼켜진 뭉치.\n남의 기억을 꺼내 공격한다. 하루의 기억도 들어 있다.',
  moods:[{say:['왜... 아무도 오지 않지?','오늘도... 손님이 없구나.'],right:'우리가 왔다고 말하기'},{say:['잊으면... 없었던 일이 된다...','아무도 기억 못 하면... 끝이야.'],right:'기억 들려주기'},{say:['무거워... 너무 무거워...','천 년 치가... 어깨에...'],right:'같이 들어 주기'}],
  acts:[act('우리가 왔다고 말하기',10,'"우리가 왔잖아요. 늦었지만, 왔어요."\n그림자 속에서 너구리의 귀가 움직였다.'),act('기억 들려주기',10,'하루는 여기까지 온 이야기를 들려주었다.\n없었던 일이 아니다. 등불 하나가 다시 켜진다.'),act('같이 들어 주기',10,'셋이 함께 떨어지는 병을 받았다.\n무게가 조금, 아주 조금 줄었다.')]},
 // 2장 히든 보스. roul: 매 턴 룰렛으로 규칙이 바뀐다
 gacha:{name:'꽝이',img:'gacha',sheet:[52,66,4,3.7],hp:11500,atk:163,def:22,exp:1500,gold:777,boss:true,scale:19,grow:[.1,.009,.05],roul:1,re:[1.1,1.1],pats:['capsules','slots','pinball','wheel','scratch','zeros'],pats2:['jackpot','slots','pinball','coinwall','wheel','zeros','scratch','capsules'],look:'천 년 동안 한 번도 안 뽑힌 캡슐이 사는 기계.\n매 턴 룰렛으로 규칙을 바꾼다. 궁지에 몰리면 두 번 돌린다!',
  moods:[{say:['다음은 1등이야. 다음은. 다음은!','한 번만 더! 한 번만 더!'],right:'같이 룰렛 돌리기'},{say:['다들 나만 보면 한숨 쉬어.','"에이, 꽝이네." 매일 들었어.'],right:'꽝 뽑고 기뻐하기'},{say:['확률은 거짓말 안 해. 네가 하지!','0%! 0%! 네가 이길 확률!'],right:'확률 안 믿는다고 하기'}],
  acts:[act('같이 룰렛 돌리기',7,'"돌아라아아!" 다 같이 룰렛을 돌렸다.\n결과는 아무래도 좋았다.'),act('꽝 뽑고 기뻐하기',7,'"꽝이다! 만세!!"\n꽝이의 눈알 룰렛이 멈췄다. "...왜 좋아해?"'),act('확률 안 믿는다고 하기',7,'"널 만날 확률도 0%였잖아."\n꽝이의 계산기가 연기를 뿜는다.')]},
});
// 보통 보스도 여러 번 지면 말없이 조금 쉬워진다: [진 횟수, 공격 배율, 체력 배율]
const HELP=[[10,.55,.65],[7,.68,.78],[5,.78,.85],[3,.88,.92]];
// 꽝이에게 진 횟수별 약화와 대사
const EASE2=[[20,.3,.3,'재방문 확률 100%! ...좋아, 네가 이겼어. 거의.'],[10,.5,.6,'열 번?! 내 계산기가 울고 있어!'],[5,.7,.8,'다섯 번 연속 꽝! 어때, 내 기분 알겠지?'],[4,.85,.9,'또 뽑으러 왔구나!'],[3,.9,.9,'또 뽑으러 왔구나!'],[2,.95,.95,'또 뽑으러 왔구나!'],[1,.97,.97,'다시 올 확률... 어라, 0%였는데?']];
const RULES={x2:{name:'대박',color:'#ff8a5a',desc:'서로 주는 피해가 2배! 막거나, 몰아치거나.'},rev:{name:'역방향',color:'#7fdcff',desc:'탄막 세상이 위아래로 뒤집힌다!'},seal:{name:'압수',color:'#d59bff',desc:'이번 턴에는 회복이 절반만 통한다!'},none:{name:'꽝',color:'#b9b5d8',desc:'아무 일도 없다. 꽝이가 제일 슬퍼하는 칸.'}};
