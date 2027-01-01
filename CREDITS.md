# 사용한 자료

| 자료 | 만든 사람 | 출처 | 라이선스 |
|---|---|---|---|
| Ninja Adventure Asset Pack (캐릭터·몬스터·맵·이펙트·음악·효과음) | Pixel-boy, AAA | https://pixel-boy.itch.io/ninja-adventure-asset-pack | CC0 1.0 |
| Galmuri11, Galmuri9 글꼴 | Lee Minseo (quiple) | https://github.com/quiple/galmuri | SIL OFL 1.1 (assets/font/OFL.txt) |

캐릭터 이름, 이야기, 코드, 탄막 패턴은 이 게임을 위해 새로 만들었다. 델타룬의 그림·음악·글은 쓰지 않았다.

허수(허수아비)·빈 막대·목검 그림은 이 게임을 위해 `tools/draw_scare.py`로 직접 그렸다.

마음이 오를 때 나는 소리(warm.wav)는 `tools/make_warm.py`로 직접 만들었다.

허수 노래(hidden1.mp3)와 꽝이 노래(kkwang1.mp3)는 이 게임을 만든 사람이 수노(Suno) AI로 만들어 온 노래다.

2장의 저울이·꽝이·기억 병·솥뚜껑·0% 검·먹물 붓 그림은 `tools/prepare_ch2.py`로 직접 그렸다. 뭉치, 먹물이, 도리와 그 밖의 2장 캐릭터·몬스터·음악은 Ninja Adventure 자료이고, 일부는 색만 바꿨다.

연습 더미 그림은 `tools/draw_dummy.py`로 직접 그렸다.

3장(물 아래)의 새 몬스터·노래(under, coast, tower, mirror, sunny)는 Ninja Adventure 팩이고, 쨍쨍이·등대·배 그림은 `tools/prepare_ch3.py`로 직접 그리거나 고쳤다.
접속자 수는 EMQX의 무료 공개 MQTT 서버(broker.emqx.io)를 쓴다. 무작위 글자 8개, 게임 별명, 레벨, 게임 속 장소만 보낸다.

3장 앞부분과 장마의 몬스터, 마을 사람, 노래(ferry, cheer, photo, rainy, rainbow)는 Ninja Adventure 팩이다. 방글이, 찰칵이, 우산검, 무지개 검은 `tools/prepare_ch3b.py`로 직접 그리거나 고쳤고, 장마(푸른 용)는 팩의 조각을 이어 붙였다. 사진 속 그림과 노 젓기 화면은 코드로 그린다.

학교와 4장의 몬스터, 마을 사람, 노래(school, snow, snowtown, icecave, palace, clock, starfield, icelake, queen, itl, itlast)는 Ninja Adventure 팩이고, 일부는 색을 바꿨다. 데굴이, 똑딱이, 깜빡별, 눈의 여왕, 이틀의 얼굴은 `tools/prepare_ch4.py`로 직접 그리거나 고쳤다. 학교 교실과 퍼즐 화면은 코드로 직접 그린다.

보스 재탕 줄이기: 주인 뭉치와 그믐 뭉치 그림은 `tools/prepare_boss5.py`로 직접 그렸다(그 전에는 팩의 GiantRacoonGold). 꿀꺽이·붉은날개·쿵쿵이·먹물이·서리의 공격 동작은 Ninja Adventure 팩의 GiantFrog, TenguRed, GiantRacoon, SquidRed, GiantBlueSamurai이고 일부는 색을 바꿨다. 보스 무대 배경은 `js/stage.js`가 직접 그린다.

길드전 보스 이글이 그림(GiantFlam)과 노래(40 - Crypt)는 Ninja Adventure 팩이다(`tools/prepare_guild.py`). 무대와 공격 그림은 코드로 직접 그렸다.
