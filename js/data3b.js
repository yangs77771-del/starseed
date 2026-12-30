'use strict';
// ───── 3장 숫자와 글 2 ───── 안개 나루, 늘맑음 마을, 없던 일 사진관, 장마
IMG2.push(...'fog grin haha flashb film grinb grinb_face cam cam_face rainy rainy_face va va_face vb vb_face vc vc_face vd vd_face dad dad_face'.split(' '));
Object.assign(MATS,{fogd:'뭉친 안개',grinp:'웃음 조각',spore:'간지럼 포자',bulb:'번쩍 전구',reel:'옛날 필름',smile:'떨어진 웃는 입',shutterm:'은빛 셔터',rainball:'천 년 빗방울'});
Object.assign(SKILLS,{
 w_umbrella:{name:'빙글 우산',job:'weapon',tp:34,type:'phys',pow:2.1,target:'all',fx:'water',desc:'우산을 돌려 적 전체를 친다.'},
 w_shutter:{name:'찰칵 베기',job:'weapon',tp:38,type:'phys',pow:2.9,target:'enemy',fx:'spark',slow:true,desc:'번쩍하고 벤다. 다음 탄막이 느려진다.'},
 w_rainwand:{name:'소나기',job:'weapon',tp:42,type:'mag',pow:2.5,target:'all',fx:'water',desc:'적 전체에게 굵은 비를 쏟는다.'},
 w_rainbow:{name:'무지개 다리',job:'weapon',tp:48,type:'phys',pow:3.4,target:'enemy',fx:'spark',pierce:1,desc:'일곱 빛으로 꿰뚫는다. 방어 무시.'},
 twin:{name:'둘이서',job:'lumi',lv:1,need:'miruFriend',tp:56,type:'mag',pow:2.8,hits:2,target:'enemy',fx:'spark',desc:'미루가 옆에 나타나 마법을 함께 쓴다. 두 번 공격.'},
});
Object.assign(WEAPONS,{
 umbrella:{name:'소나기 우산검',ch:3,tier:5,atk:57,mag:22,skill:'w_umbrella',cost:1700,mats:{fogd:5,spore:4},desc:'비가 안 오는 마을에서 천 년 동안 안 팔렸다.'},
 shutter:{name:'셔터 칼',ch:3,tier:5,atk:59,mag:16,crit:.18,skill:'w_shutter',cost:1900,mats:{bulb:5,reel:4,shutterm:1},desc:'벨 때마다 찰칵 소리가 난다. 치명타 +18%.'},
 rainwand:{name:'빗방울 지팡이',ch:3,tier:5,atk:18,mag:66,skill:'w_rainwand',cost:1900,mats:{fogd:4,grinp:4,smile:1},desc:'흔들면 어깨가 조금 젖는다.'},
 rainbow:{name:'무지개 검',ch:3,tier:5,atk:70,mag:62,crit:.12,skill:'w_rainbow',cost:4200,mats:{rainball:1,smile:1,shutterm:1,grinp:5},desc:'비가 온 다음에만 만들 수 있다. 치명타 +12%.'},
});
Object.assign(ITEMS,{
 sunbun:{name:'해바라기 빵',ch:3,price:170,heal:380,desc:'체력 380 회복.'},
 rainsoup:{name:'다 같이 수프',ch:3,price:240,heal:230,party:1,desc:'모두의 체력 230 회복.'},
});
Object.assign(GEAR,{
 boots:{name:'노란 장화',ch:3,price:1200,def:11,desc:'모두의 방어 +11'},
 whistle:{name:'나루지기 호루라기',ch:3,price:1300,tp:35,desc:'TP 35를 갖고 전투 시작'},
 quilt:{name:'둘이 덮는 이불',secret:1,def:22,desc:'방어 +22, 턴마다 모두의 체력 5% 회복'},
});
// 미루전에서 진화한 뒤에는 이름이 바뀐다
{const L=GEAR.lantern,on=()=>typeof G!=='undefined'&&G.S&&G.S.flags.dadlamp;Object.defineProperty(L,'name',{enumerable:true,get:()=>on()?'아빠의 등불':'정체불명의 등불'});Object.defineProperty(L,'desc',{enumerable:true,get:()=>on()?'쓰러질 공격을 전투마다 3번 체력 1로 버틴다. 루미네 아빠 거다.':'쓰러질 공격을 전투마다 3번 체력 1로 버틴다. 바닥에 닳은 이름이...'});}
Object.assign(ENEMIES,{
 // ── 안개 나루 ──
 fog:{name:'안개동이',img:'fog',hp:660,atk:74,def:15,exp:66,gold:78,drop:'fogd',pats:['mist','bells'],look:'안개가 뭉쳐서 생긴 아이. 배가 부딪힐까 봐\n매일 밤 종을 치고 다닌다.',say:['앞이 안 보여? 나도!','댕... 댕...','어디 가? 어디 가?'],
  acts:[act('손잡고 걷기',55,'하루가 손을 내밀었다. 안개라서 안 잡히지만\n안개동이는 잡힌 척해 준다.'),act('종소리 따라 하기',45,'"댕~!"\n안개동이가 음이 조금 틀렸다고 고쳐 준다.'),act('입으로 불기',-40,'후우우!\n안개동이가 흩어졌다가 화난 얼굴로 다시 모였다!')]},
 // ── 늘맑음 마을 ──
 grin:{name:'방실이',img:'grin',hp:690,atk:78,def:15,exp:70,gold:82,fly:true,drop:'grinp',pats:['hearts','giggle'],look:'항상 웃고 있다. 웃는 것 말고는\n아무도 안 가르쳐 줬다.',say:['하하! 하하하!','안 웃기는데 웃겨!','너도 웃어 봐!'],
  acts:[act('재미없는 농담',55,'"소금이 죽으면? 죽염."\n방실이가 처음으로 안 웃었다. 시원해 보인다.'),act('가만히 옆에 있기',45,'아무 말도 안 했다. 방실이의 입꼬리가\n천천히 내려와서, 편하게 쉰다.'),act('더 크게 웃기',-40,'"하하하하하!"\n방실이가 지지 않으려고 두 배로 웃는다!')]},
 haha:{name:'웃음버섯',img:'haha',hp:800,atk:76,def:19,exp:74,gold:86,drop:'spore',pats:['hahaRow','tickle'],look:'간지럼 포자를 뿌린다.\n자기가 제일 간지럼을 많이 탄다.',say:['간질간질~','히히, 그만! 그만!','으하하 배 아파!'],
  acts:[act('간지럼 참기',55,'하루가 꾹 참았다. 1초, 2초, 3초!\n웃음버섯이 존경하는 눈으로 본다.'),act('물 뿌려 주기',45,'물을 뿌리자 웃음버섯이 "후우..." 하고\n천 년 만에 숨을 골랐다.'),act('간지럽히기',-40,'"푸하하하하!!"\n포자가 사방으로 터졌다!')]},
 // ── 없던 일 사진관 ──
 flashb:{name:'반짝벌레',img:'flashb',hp:760,atk:82,def:16,exp:80,gold:90,drop:'bulb',pats:['flashpop','blinkf'],look:'사진 찍을 때 번쩍하는 전구에 산다.\n어두운 걸 무서워해서 불을 못 끈다.',say:['번쩍!','눈 감지 마!','하나, 둘...!'],
  acts:[act('눈 감아 주기',55,'하루가 눈을 꼭 감고 기다렸다.\n반짝벌레가 처음으로 불을 끄고 쉰다.'),act('그림자 놀이',45,'손으로 토끼를 만들었다.\n반짝벌레가 신나서 빛을 비춰 준다.'),act('손으로 가리기',-35,'깜깜해졌다!\n반짝벌레가 놀라서 마구 터진다!')]},
 film:{name:'필름뱀',img:'film',hp:880,atk:80,def:20,exp:84,gold:94,drop:'reel',pats:['strip','sprocket'],look:'버려진 사진들의 필름이 엉켜서 생겼다.\n몸속에 누군가의 우는 얼굴이 가득하다.',say:['스르륵... 찰칵...','이건 지워야 하는데...','보면 안 돼.'],
  acts:[act('사진 봐 주기',55,'몸에 찍힌 사진을 하나하나 봐 줬다.\n"...지우지 마?" 필름뱀이 묻는다.'),act('엉킨 데 풀기',45,'꼬인 필름을 살살 풀어 줬다.\n필름뱀이 길게 기지개를 켠다.'),act('가위 꺼내기',-45,'싹둑.\n필름뱀이 온몸을 곤두세운다!')]},
 // ── 보스 1: 방글이 ──
 grinb:{name:'방글이',img:'grinb',sheet:[56,60,4,3.9],sp:14,hp:8200,atk:88,def:18,exp:380,gold:700,boss:true,help:1,drop:'smile',pats:['bg_masks','bg_spear','bg_copy','bg_jaws'],look:'늘맑음 마을의 문지기. 웃는 가면을 쓰고 있다.\n가면 안쪽 얼굴은 자기도 본 지 오래됐다.',
  moods:[{say:['웃어! 왜 안 웃어?','입꼬리! 입꼬리가 내려갔다!'],right:'못생긴 표정 짓기'},{say:['가면 벗는 법을 까먹었어.','이거... 언제부터 쓰고 있었지?'],right:'가면 끈 풀어 주기'},{say:['여긴 슬픈 사람 못 들어와.','문지기는 절대 울면 안 돼.'],right:'수고했다고 하기'}],
  acts:[act('못생긴 표정 짓기',12,'셋이 동시에 제일 못생긴 표정을 지었다.\n"풉." 방금 건 가면이 아니라 진짜 웃음이다.'),act('가면 끈 풀어 주기',12,'도리가 뒤로 돌아가 끈을 만졌다.\n꽉 묶인 매듭이 하나 풀렸다.'),act('수고했다고 하기',12,'"매일 서 있느라 힘들었겠다."\n방글이의 창이 조금 내려갔다. 아무도 해 준 적 없는 말이다.')],
  show:[{p:'bg_masks',s:'입장료는 웃음이다! 자, 가면 하나씩!'},{p:'bg_spear',s:'거기, 안 웃는 손님! 줄 똑바로 서!'},{p:'bg_copy',s:'나 따라 해 봐! 요렇게, 요렇게!'},{p:'bg_jaws',s:'더 크게! 이가 다 보이게!'}],
  show2:[{p:'bg_copy',s:'다시! 이번엔 더 길다! 틀리면 처음부터!'},{p:'bg_spear',s:'나는 문지기야. 슬픈 건 하나도 못 들여보내.'},{p:'bg_jaws',s:'하하... 하하하... 턱이... 안 다물어져...'},{p:'bg_masks',s:'자꾸 벗겨지려고 해. 안 돼. 안 돼!'}],
  greet:[[1,['또 왔네! 이번엔 웃는 거 연습했어?']],[2,['"$" 할 때 표정 좋던데! 아파서 그런 거였어?']],[3,['...계속 오네. 안 웃긴데도.']],[6,['있지, 너 올 때는 진짜로 웃음이 나.']]],
  turn:{show2:['*가면에 금이 갔다. 틈 사이로 눈이 보인다. 웃고 있지 않다.','보, 보지 마! 하하! 아무것도 아니야!']}},
 // ── 보스 2: 찰칵이 ──
 cam:{name:'찰칵이',img:'cam',sheet:[60,64,4,3.7],sp:16,hp:9000,atk:87,def:20,exp:430,gold:800,boss:true,help:1,drop:'shutterm',pats:['cam_snap','cam_film','cam_flash','cam_multi','cam_zoom'],look:'오래된 사진기. 웃지 않은 사진은 없던 일로 한다.\n버린 사진을 전부 서랍에 넣어 둔 건 비밀이다.',
  moods:[{say:['자, 김치! 다시!','눈 감았잖아! 다시!'],right:'눈 감고 찍히기'},{say:['잘 나온 것만 남겨야 해.','흔들린 건 버려! 버려!'],right:'흔들린 사진 칭찬하기'},{say:['우는 사진은 아무도 안 찾아가.','벽에 걸 수가 없잖아. 저런 건.'],right:'그 사진 갖고 싶다고 하기'}],
  acts:[act('눈 감고 찍히기',12,'셋 다 눈을 감고 찍혔다. 도리는 콧물도 나왔다.\n"...이상하네. 왜 자꾸 보게 되지?"'),act('흔들린 사진 칭찬하기',12,'"이건 뛰고 있어서 흔들린 거잖아. 제일 신났을 때!"\n찰칵이의 렌즈가 한 바퀴 돌았다.'),act('그 사진 갖고 싶다고 하기',12,'루미가 말했다. "그거, 나 줘. 내 거야."\n찰칵이의 셔터가 떨린다.')],
  show:[{p:'cam_snap',s:'하나, 둘! 틀 안에 있으면 찍힌다!'},{p:'cam_film',s:'필름 갈아 끼우는 중! 비켜, 비켜!'},{p:'cam_flash',s:'번쩍하면 움직이지 마! 흔들려!'},{p:'cam_multi',s:'연속 촬영! 하나라도 건지자!'},{p:'cam_zoom',s:'가까이, 더 가까이! 표정이 안 보여!'}],
  show2:[{p:'cam_flash',s:'왜 자꾸 흔들려... 내 손이 떨리는 건가?'},{p:'cam_multi',s:'이것도 아니야. 이것도. 이것도!'},{p:'cam_snap',s:'웃어! 한 장만! 한 장만 웃어 줘!'},{p:'cam_zoom',s:'...너 지금, 우는 거야? 그건 안 찍을래.'},{p:'cam_film',s:'서랍 열지 마! 거긴 안 돼!'}],
  greet:[[1,['다시 찍으러 왔구나! 그래, 한 번에 잘 나오는 사람 없지!']],[2,['"$" 때 얼굴 봤어? 완전 흔들렸더라!']],[3,['세 번째 손님은 처음이야. 보통은 한 장 찍고 가거든.']],[6,['이제 너희 얼굴은 눈 감고도 찍겠다.']]],
  turn:{show2:['*서랍이 쏟아졌다. 우는 얼굴, 화난 얼굴, 자는 얼굴. 천 년 치 사진이 바닥을 덮는다.','아... 안 버렸어. 버린 거 아니야. ...버릴 수가 없었어.']}},
 // ── 보스 5: 장마 ── 마을 사람이 하나씩 울 때마다 공격이 약해진다 (ch3b.js의 RAIN_CRY)
 rainy:{name:'장마',img:'rainy',sheet:[120,96,4,2.2],sp:13,hp:16500,atk:124,def:22,exp:900,gold:1500,boss:true,help:1,drop:'rainball',pats:['r_lines','r_waves','r_bolt','r_flood','r_pass','r_umb'],look:'호수 바닥에 살던 푸른 용. 마을이 천 년 동안 참은 눈물을\n혼자 다 마셨다. 배가 아프다.',
  moods:[{say:['너무... 많이 마셨어.','배가 아파... 천 년 치야...'],right:'같이 울기'},{say:['내가 내리면 다들 싫어해.','맑은 게 좋잖아. 다들.'],right:'비 맞으며 웃기'},{say:['쏟으면... 다 떠내려가.','참아야 해. 내가 참아야 해.'],right:'조금씩 내려도 된다고 하기'}],
  acts:[act('같이 울기',9,'셋이 같이 울었다. 도리가 제일 크게 울었다.\n장마의 배가 조금 꺼졌다.'),act('비 맞으며 웃기',9,'셋이 입을 벌리고 비를 받아먹었다.\n"...시원해?" 장마가 조심스럽게 묻는다.'),act('조금씩 내려도 된다고 하기',9,'"한꺼번에 말고, 오늘은 조금만. 내일 또 조금."\n장마가 천천히 숨을 내쉰다. 빗줄기가 가늘어진다.')],
  show:[{p:'r_lines',s:'비켜... 쏟아진다...!'},{p:'r_waves',s:'물결이... 멈추지 않아...'},{p:'r_bolt',s:'귀 막아! 천둥은 나도 무서워!'},{p:'r_umb',s:'사방에서 온다...! 피할 데가 없어!',l:'우산! 다들 내 우산 밑으로 들어와!'},{p:'r_flood',s:'차오른다... 목까지 차올라...'},{p:'r_pass',s:'나 좀... 지나갈게...!'}],
  show2:[{p:'r_pass',s:'가만히 있으면 더 아파...!'},{p:'r_flood',s:'천 년 전 아이가 삼킨 울음. 아직도 여기 있어.'},{p:'r_umb',s:'왜 안 도망가? 다 젖었잖아...',l:'젖으면 말리면 돼!'},{p:'r_bolt',s:'미안... 미안...! 멈출 수가 없어!'},{p:'r_waves',s:'...따뜻해. 이거, 누구 눈물이야?'},{p:'r_lines',s:'조금만... 조금만 더 내리면...'}],
  greet:[[1,['...돌아왔어? 흠뻑 젖었는데...']],[2,['"$"... 아팠지. 미안...']],[3,['왜 자꾸 와... 나 때문에 다 젖는데...']],[6,['...너희 올 때마다, 배가 조금 덜 아파.']]],
  turn:{show2:['*장마의 배에서 빛이 샌다. 작은 울음소리 천 개가 한꺼번에 들린다.','...다 기억나. 강아지. 할아버지. 부서진 인형. 안 돌아온 배.']},
  last:{p:'r_last',say:['더는... 못 참아...','다들, 피해...!!','천 년 치다아아아!!'],lumi:'안 피해. 같이 맞을 거야!',tired:['...다 나왔어. 이제 없어.','배가... 안 아파.','...햇볕 냄새 난다.'],end:['마지막 빗줄기는 따뜻했다. 아무도 피하지 않았다.','장마의 배가 홀쭉해졌다.\n지금이라면 말을 걸 수도, 끝낼 수도 있다.']}},
});
