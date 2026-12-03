import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,r as n}from"./framework-DjPHiq1u.js";var r=e(t(),1),i=n(),a=[{id:`event`,name:`행사 안내`,mark:`행`,description:`일정·장소·대상·신청 방법을 한눈에 안내합니다.`},{id:`ministry`,name:`사역 소개`,mark:`사`,description:`사역의 비전, 활동, 참여 방법을 소개합니다.`},{id:`faith`,name:`신앙 주제 이해 돕기`,mark:`신`,description:`어려운 신앙 개념을 관계와 구조로 쉽게 설명합니다.`},{id:`churchlife`,name:`교회생활 안내`,mark:`교`,description:`예배·소그룹·교육·봉사 참여 방법을 안내합니다.`},{id:`summary`,name:`설교·강의 핵심 정리`,mark:`말`,description:`핵심 메시지와 적용점을 간결하게 정리합니다.`},{id:`process`,name:`등록·참여 과정 안내`,mark:`등`,description:`새가족 등록과 각종 참여 절차를 단계별로 보여줍니다.`},{id:`facility`,name:`장소·시설 이용 안내`,mark:`장`,description:`위치, 이용 순서와 주의사항을 명료하게 안내합니다.`},{id:`equipment`,name:`물품·장비 사용법 안내`,mark:`물`,description:`준비부터 사용, 정리까지 따라 하기 쉽게 설명합니다.`},{id:`campaign`,name:`캠페인·실천 안내`,mark:`캠`,description:`참여 이유와 구체적인 실천 방법을 제시합니다.`},{id:`report`,name:`사역 현황 보고`,mark:`보`,description:`활동, 참여, 변화와 성과를 시각적으로 보고합니다.`}],o=[{id:`balanced`,name:`균형형`,mark:`60:40`,description:`정보 60% · 시각 요소 40%로 안정적인 가독성을 만듭니다.`},{id:`information`,name:`정보 중심`,mark:`75:25`,description:`글과 도표를 중심으로 많은 정보를 또렷하게 전달합니다.`},{id:`visual`,name:`비주얼 중심`,mark:`40:60`,description:`삽화와 아이콘을 중심으로 빠른 이해와 관심을 이끕니다.`}],s=[{id:`radial`,name:`방사형`,en:`Radial`,mark:`◎`,description:`중심 주제에서 연관 요소가 바깥으로 확장`,bestFor:`핵심 가치, 조직, 영향력, 브레인맵`,flow:`중심 진리 → 연관 요소 확장`},{id:`step`,name:`단계형`,en:`Step / Process`,mark:`01`,description:`시작부터 완료까지 순차적인 흐름 강조`,bestFor:`사용법, 절차, 성장, 프로젝트`,flow:`시작 → 단계 → 실행 → 완료`},{id:`section`,name:`섹션형`,en:`Section / Modular`,mark:`▦`,description:`독립된 정보를 카드와 구획으로 병렬 배치`,bestFor:`소개, 요약 리포트, 기관 안내`,flow:`핵심 요약 + 독립 정보 모듈`},{id:`timeline`,name:`타임라인형`,en:`Timeline`,mark:`→`,description:`시간과 사건의 변화 과정을 연대기로 표현`,bestFor:`역사, 성경 사건, 일정, 성장 과정`,flow:`이전 → 전환 → 현재 → 미래`},{id:`comparison`,name:`비교형`,en:`Comparison`,mark:`VS`,description:`둘 이상의 대상과 차이를 나란히 대비`,bestFor:`교리 비교, Before/After, 선택`,flow:`기준 → A와 B → 차이 → 결론`},{id:`hierarchy`,name:`피라미드형`,en:`Hierarchy`,mark:`△`,description:`우선순위와 권위, 중요도의 층위를 표현`,bestFor:`조직, 성장 단계, 리더십 구조`,flow:`기초 → 중간 → 핵심/정점`},{id:`cycle`,name:`순환형`,en:`Cycle`,mark:`↻`,description:`반복되는 흐름과 요소 간 상호작용 강조`,bestFor:`제자훈련, 선순환, 생명 주기`,flow:`시작 → 실행 → 점검 → 반복`},{id:`data`,name:`데이터 시각화형`,en:`Data Visualization`,mark:`%`,description:`숫자와 통계를 차트·그래프로 시각화`,bestFor:`통계, 보고서, 성과, 현황`,flow:`핵심 수치 → 비교 → 맥락 → 결론`},{id:`solution`,name:`문제-해결형`,en:`Problem → Solution`,mark:`!→`,description:`문제의 긴장에서 해결과 결과로 전환`,bestFor:`전도, 캠페인, 제안, 후원`,flow:`문제 → 원인 → 해결 → 결과`},{id:`story`,name:`스토리텔링형`,en:`Narrative`,mark:`…`,description:`독자가 따라가는 이야기와 감정의 여정`,bestFor:`간증, 성경 이야기, 브랜드 소개`,flow:`상황 → 갈등 → 변화 → 결론`}],c=[{id:`encyclopedic`,name:`백과사전식`,en:`Encyclopedic`,mark:`백`,description:`정의와 사실을 객관적이고 정확하게 정리`,flow:`정의 → 핵심 항목 → 근거 → 요약`},{id:`summary`,name:`요약식`,en:`Summary`,mark:`요`,description:`짧은 문장과 키워드로 핵심만 빠르게 전달`,flow:`한 줄 메시지 + 보조 포인트 3개`},{id:`narrative`,name:`스토리텔링식`,en:`Narrative`,mark:`담`,description:`상황과 갈등, 변화가 이어지는 이야기 방식`,flow:`상황 → 갈등 → 변화 → 결론`},{id:`driven`,name:`데이터 중심`,en:`Data-driven`,mark:`%`,description:`통계와 수치, 검증 가능한 근거로 설득`,flow:`핵심 수치 → 비교 → 해석 → 출처`},{id:`qa`,name:`질문형`,en:`Q&A`,mark:`?`,description:`질문을 던지고 답을 찾아가며 참여 유도`,flow:`핵심 질문 → 탐색 → 답변 → 적용`},{id:`problem`,name:`문제제기형`,en:`Problem-driven`,mark:`!`,description:`위험과 필요를 제시하고 행동을 촉구`,flow:`문제 → 위험 → 전환 → 행동`},{id:`emotional`,name:`감성형`,en:`Emotional`,mark:`♡`,description:`이미지와 카피를 통해 공감과 분위기 형성`,flow:`공감 → 장면 → 메시지 → 초대`},{id:`manual`,name:`매뉴얼형`,en:`Instructional`,mark:`✓`,description:`누구나 따라 할 수 있게 행동 단위로 안내`,flow:`준비 → 단계별 실행 → 점검`}],l=[{id:`auto`,name:`자동 추천`,mark:`AI`,description:`선택한 목적과 내용에 맞는 이미지 스타일을 자동으로 적용`},{id:`minimal`,name:`미니멀형`,mark:`—`,description:`여백 중심, 핵심 메시지 강조`},{id:`editorial`,name:`에디토리얼형`,mark:`Aa`,description:`잡지형 편집과 타이포그래피 강조`},{id:`flat`,name:`플랫 디자인형`,mark:`■`,description:`단순한 벡터와 명확한 색면`},{id:`isometric`,name:`아이소메트릭형`,mark:`◇`,description:`입체적 공간감과 3D 구조`},{id:`journalism`,name:`데이터 저널리즘형`,mark:`↗`,description:`분석 그래픽과 근거 중심 구성`},{id:`brutal`,name:`브루탈리즘형`,mark:`▰`,description:`강한 대비와 실험적 타이포`},{id:`mono-editorial`,name:`흑백 에디토리얼 삽화형`,mark:`◐`,description:`순수 흑백·검은 실루엣·길쭉한 인체의 현대 북 에디토리얼 삽화`},{id:`quirky-pastel-portrait`,name:`펜 선화 삽화형`,mark:`◒`,description:`긴 선형 코·작은 점눈·길쭉하고 단순한 인물의 소박한 펜 선화`},{id:`photoreal-illustration`,name:`포토리얼리즘 삽화형`,mark:`◉`,description:`사진처럼 사실적인 인물·공간과 자연스러운 다큐멘터리 장면`},{id:`toddler-doodle`,name:`유아용 인포그래픽 삽화형`,mark:`유`,description:`큰 둥근 머리·좁은 몸통·가느다란 팔다리와 밝은 평면색의 어린이 주일학교 카툰`},{id:`cute-folk-line`,name:`개성 있는 현대 인물 삽화`,mark:`인`,description:`서로 다른 얼굴과 현대적 헤어스타일, 또렷한 선과 선명한 채색`},{id:`cute-toddler-line`,name:`귀여운 유아 라인 삽화형`,mark:`아`,description:`낯설고 다양한 얼굴·현대 복장·맑은 수채 질감의 유럽 독립 그림책 삽화`}],u=[`mono-editorial`,`quirky-pastel-portrait`,`photoreal-illustration`,`toddler-doodle`,`cute-folk-line`,`cute-toddler-line`],d=[{id:`A4 세로 이미지 — 2480×3508 PNG, 300dpi`,name:`A4 세로형`,mark:`A4`,description:`2480×3508 PNG · 300dpi · 인쇄물과 게시용`},{id:`4:5 세로 이미지 — 1080×1350 PNG`,name:`4:5 세로형`,mark:`4:5`,description:`1080×1350 PNG · 모바일과 SNS 피드용`},{id:`정사각형 이미지 — 1080×1080 PNG`,name:`정사각형`,mark:`1:1`,description:`1080×1080 PNG · 카드뉴스와 SNS용`},{id:`A4 가로 이미지 — 3508×2480 PNG, 300dpi`,name:`A4 가로형`,mark:`A4`,description:`3508×2480 PNG · 300dpi · 가로 인쇄물과 게시용`},{id:`웹 가로 이미지 — 1600×900 PNG`,name:`웹 가로형`,mark:`WEB`,description:`1600×900 PNG · 홈페이지와 블로그용`},{id:`유튜브 썸네일 이미지 — 1280×720 PNG`,name:`유튜브 썸네일`,mark:`YT`,description:`1280×720 PNG · 영상 대표 이미지용`}],f=[{id:`layout-reference`,src:`reference-guides/layout-styles.png`,title:`레이아웃 구조 한눈에 보기`,description:`방사형·단계형·섹션형·타임라인형·비교형·데이터 시각화형·스토리텔링형의 차이와 활용 예시`,tag:`정보 구조`,width:1680,height:941},{id:`visual-reference`,src:`reference-guides/advanced-styles.png`,title:`고급 디자인 스타일 비교`,description:`미니멀·에디토리얼·아이소메트릭·플랫·브루탈리즘·데이터 저널리즘 스타일의 시각적 특징`,tag:`디자인 관점`,width:1680,height:942},{id:`church-reference`,src:`reference-guides/church-sermon-guide.png`,title:`교회·설교용 구조와 설명 방식`,description:`본문 전개, 말씀 중심, 성경 흐름, 문제–복음–회복, 적용 계단, 비교, 감성 스토리 구조의 실제 구성`,tag:`교회 특화`,width:1499,height:1e3}],p=[{title:`행사 안내`,purpose:`event`,layout:`section`,content:`summary`,visual:`photoreal-illustration`,note:`일정·장소·신청 방법을 빠르게`},{title:`사역 소개`,purpose:`ministry`,layout:`radial`,content:`summary`,visual:`photoreal-illustration`,note:`비전과 주요 활동을 한눈에`},{title:`신앙 주제 이해 돕기`,purpose:`faith`,layout:`comparison`,content:`encyclopedic`,visual:`quirky-pastel-portrait`,note:`어려운 개념을 쉽고 정확하게`},{title:`교회생활 안내`,purpose:`churchlife`,layout:`section`,content:`manual`,visual:`quirky-pastel-portrait`,note:`예배부터 봉사까지 친절하게`},{title:`설교·강의 핵심 정리`,purpose:`summary`,layout:`section`,content:`summary`,visual:`minimal`,note:`핵심 메시지와 적용을 또렷하게`},{title:`등록·참여 과정 안내`,purpose:`process`,layout:`step`,content:`manual`,visual:`flat`,note:`복잡한 절차를 단계별로`},{title:`장소·시설 이용 안내`,purpose:`facility`,layout:`section`,content:`manual`,visual:`photoreal-illustration`,note:`위치와 이용 규칙을 명확하게`},{title:`물품·장비 사용법 안내`,purpose:`equipment`,layout:`step`,content:`manual`,visual:`photoreal-illustration`,note:`준비·사용·정리를 순서대로`},{title:`캠페인·실천 안내`,purpose:`campaign`,layout:`solution`,content:`manual`,visual:`quirky-pastel-portrait`,note:`공감에서 구체적인 행동까지`},{title:`사역 현황 보고`,purpose:`report`,layout:`data`,content:`driven`,visual:`journalism`,note:`활동과 성과를 근거 중심으로`}];function m(e,t){return e.find(e=>e.id===t)??e[0]}function h(){let[e,t]=(0,r.useState)(`event`),[n,h]=(0,r.useState)(`section`),[v,x]=(0,r.useState)(`summary`),[S,C]=(0,r.useState)(`balanced`),[w,T]=(0,r.useState)(`auto`),[E,D]=(0,r.useState)(``),[O,k]=(0,r.useState)(`A4 세로 이미지 — 2480×3508 PNG, 300dpi`),[A,j]=(0,r.useState)(``),[M,N]=(0,r.useState)(``),[P,F]=(0,r.useState)(``),[I,L]=(0,r.useState)(``),[R,z]=(0,r.useState)(!1),[B,V]=(0,r.useState)(`layouts`),[H,U]=(0,r.useState)(null),W=m(a,e),G=m(s,n),K=m(c,v),q=m(o,S),J=m(l,w),Y=l.filter(e=>[`auto`,`quirky-pastel-portrait`,`photoreal-illustration`].includes(e.id)),X=l.filter(e=>![`auto`,`quirky-pastel-portrait`,`photoreal-illustration`].includes(e.id)),Z=(0,r.useMemo)(()=>{let e=A.trim()||`[인포그래픽 주제]`,t=P.trim()||`[제공 자료에서 독자가 기억해야 할 핵심 메시지를 한 문장으로 자동 추출]`,n=I.trim()||`[시각화할 원문 또는 핵심 자료를 여기에 입력]`,r=J.id===`quirky-pastel-portrait`?`

[최종 출력 승인 조건 — 인물]
- 최종 이미지의 모든 인물은 반드시 긴 한 줄 코, 작은 점눈, 작은 선 입, 길고 비대칭인 얼굴, 가늘고 단순한 몸, 평면 파스텔 선화를 동시에 보여야 한다.
- 사실적인 수채화 여성·남성, 예쁘고 비례가 정확한 얼굴, 섬세한 피부·머리카락·옷 주름이 하나라도 보이면 승인하지 말고 인물만 전면 재생성하라.
- 이 승인 조건은 원문의 분위기, 배경 표현, 자동 미화, 완성도 향상보다 우선한다.`:``,i=u.includes(J.id)?`

[인물 스타일 최우선 원칙 — 배경보다 높은 우선순위]
- 선택한 '${J.name}'의 인물 지침을 이 이미지의 가장 중요한 시각 기준으로 적용하라.
- 인물이 필요한 장면에서는 얼굴형, 눈·코·입, 머리 모양, 신체 비율, 손과 자세, 선의 굵기, 색상과 질감을 선택한 스타일 지침 그대로 일관되게 유지하라.
- 인물 스타일을 먼저 확정한 뒤 레이아웃, 소품, 아이콘과 배경을 그 인물 스타일에 맞춰 단순화하라. 배경을 먼저 만든 뒤 인물을 배경 화풍에 맞춰 변형하지 마라.
- 인물 지침과 배경·공간·조명·장식 지침이 충돌하면 인물 지침을 우선하고, 배경을 축소하거나 생략하라.
- 배경은 인물과 정보 전달을 보조하는 2차 요소다. 복잡한 배경, 과도한 원근, 조명과 장식 때문에 얼굴이나 인체 특징이 흐려지지 않게 하라.
- 여러 인물은 선택한 스타일의 공통 조형 언어를 공유하되, 상세 지침이 서로 다른 얼굴형·체형·헤어스타일·자세를 요구하면 그 차이를 유지하라. 동일한 얼굴이나 체형을 복제하지 마라.
- 사용자 직접 입력이 배경 분위기만 지시한다면 선택한 인물 스타일을 변경하지 마라. 사용자가 인물 스타일 자체를 명시적으로 바꾼 경우에만 그 지시를 반영하라.
- 내용상 인물이 불필요하면 억지로 추가하지 말되, 인물을 사용하는 순간에는 배경의 완성도보다 인물 스타일의 정확성과 일관성을 우선하라.`:``,a=E.trim()?`

[사용자 직접 입력 시각 스타일 — 최우선 적용]
${E.trim()}
- 위 직접 입력 지침이 선택 메뉴의 일반 지침과 충돌하면 직접 입력 지침을 우선하라.
- 단, 선택한 이미지 규격, 한국어 텍스트 정확성, 콘텐츠 사실성 및 안전 관련 요구는 그대로 지켜라.`:``,o=J.id===`mono-editorial`?`
사용자가 제시하는 모든 장면과 스토리를 아래에서 정의하는 동일한 에디토리얼 미니멀 일러스트 스타일로 표현한다. 시대, 장소, 직업, 연령, 배경은 자유롭게 변경할 수 있지만, 인물의 얼굴 구조, 신체 비율, 선의 사용 방식, 검은 면과 흰 면의 구성 방식, 조형 언어는 어떤 장면에서도 절대 변경하지 않는다.

모든 이미지는 하나의 현대 북디자인(Book Editorial Illustration) 프로젝트에서 제작된 것처럼 완벽한 통일성을 유지한다.

얼굴

모든 인물의 얼굴은 세로로 약간 긴 둥근 타원형 또는 세로형 둥근 직사각형이다.

광대와 턱선은 거의 표현하지 않으며 얼굴은 하나의 평평한 면처럼 단순하게 구성한다.

얼굴 안의 정보량은 극도로 적게 유지한다.

눈은 작은 점 또는 매우 짧은 타원 두 개만 사용한다.

눈동자, 흰자, 속눈썹, 쌍꺼풀은 표현하지 않는다.

눈썹은 짧고 굵은 곡선 하나만 사용한다.

코는 ㄱ자 형태 또는 한 번 꺾인 짧은 선 하나만 사용한다.

입은 아주 짧은 직선이나 작은 곡선 하나만 사용한다.

귀는 작은 반원으로만 표현하며 내부 구조는 거의 생략한다.

얼굴에는 명암, 피부 질감, 볼터치, 입체감, 음영을 절대 넣지 않는다.

여러 인물이 등장하는 경우

여러 명이 등장할 때는 모든 인물이 같은 사람처럼 보이지 않도록 각각 서로 다른 얼굴형, 체형, 키, 헤어스타일, 자세, 표정을 가진다.

단, 이러한 차이는 동일한 조형 언어 안에서만 표현하며 전체 스타일은 절대 변하지 않는다.

얼굴은 다음과 같이 다양하게 표현한다.

세로로 조금 더 긴 타원형

좁고 긴 둥근 직사각형

둥글고 짧은 타원형

아래쪽이 약간 좁아지는 타원형

볼이 약간 넓은 형태

얼굴 길이가 조금 긴 형태

단, 모두 동일한 미니멀 얼굴 구조를 유지하며 광대와 턱선을 사실적으로 표현하지 않는다.

체형도 다양하게 표현한다.

매우 키가 큰 사람, 평균 키, 작은 키, 매우 마른 체형, 통통한 체형, 어깨가 넓은 체형, 어깨가 좁은 체형, 상체가 긴 체형, 다리가 긴 체형, 둥근 체형, 직선적인 체형

의상 실루엣도 다양하게 구성한다.

셔츠, 블라우스, 니트, 가디건, 재킷, 원피스, 롱스커트, 슬림 팬츠, 와이드 팬츠

헤어스타일도 다양하게 표현한다.

남성은 포마드, 짧은 옆가르마, 자연스러운 숏컷, 약한 컬 등을 사용한다.

여성은 단발, 중단발, 긴 생머리, 자연스러운 웨이브, 묶은 머리 등을 사용한다.

단, 모든 머리카락은 하나의 검은 실루엣 덩어리(one solid black shape)로 표현하며 잔머리나 머리카락 결은 절대 그리지 않는다. 모든 인물은 서로 다른 포즈, 손동작, 시선 방향, 자세를 가져야 하며 복사한 듯 동일한 자세를 사용하지 않는다.

스타일은 하나지만 모든 인물은 즉시 다른 사람으로 구별되어야 한다.

머리카락: 머리카락은 하나의 매끈한 검은 실루엣으로 표현한다. 머리카락 결, 잔머리, 가닥 표현은 절대 하지 않는다. 검은 면 자체가 머리 모양을 만든다.

표정: 감정 표현은 매우 절제한다. 과장된 웃음이나 찡그림을 사용하지 않는다. 눈썹과 입의 아주 작은 변화만으로 감정을 표현한다. 차분하고 지적인 분위기를 유지한다.

신체: 몸은 실제보다 길쭉한 비율을 사용한다. 머리는 몸의 약 1/6 정도 크기로 유지한다. 목은 짧고 가늘다. 팔과 다리는 길고 가늘게 표현한다. 손은 단순한 곡선 형태이며 손가락은 두세 개의 곡선만 사용한다. 근육, 관절, 해부학적 표현은 모두 생략한다.

의상: 현대적인 캐주얼 의상을 사용한다. 셔츠, 블라우스, 니트, 슬랙스, 원피스, 롱스커트, 와이드 팬츠 등을 단순한 큰 면으로 표현한다. 주름은 최소한으로 사용한다. 단추, 봉제선, 주머니 등 세부 묘사는 최소화한다.

소품: 책, 노트, 가방, 연필, 노트북, 악기, 컵 등 모든 소품 역시 동일한 조형 언어로 단순하게 표현한다. 세부 묘사보다 큰 형태를 우선한다.

선 표현: 모든 선은 일정한 굵기의 검은 선을 사용한다. 벡터 일러스트처럼 매우 정돈된 선을 유지한다. 브러시 느낌이나 연필 느낌을 넣지 않는다. 해칭, 크로스해칭, 질감 표현은 절대 사용하지 않는다.

채색: 순수한 흑백만 사용한다. 검은 면과 흰 면만으로 화면을 구성한다. 회색은 절대 사용하지 않는다. 그라데이션을 절대 사용하지 않는다. 텍스처를 절대 사용하지 않는다. 명암을 절대 사용하지 않는다. 입체 표현을 절대 사용하지 않는다.

화면 구성: 인물 사이에는 충분한 여백을 둔다. 복잡한 배경은 넣지 않는다. 큰 검은 면과 넓은 흰 여백이 균형을 이루도록 구성한다. 전체 화면은 현대 북디자인의 에디토리얼 일러스트처럼 절제되고 그래픽적인 인상을 유지한다.

반드시 유지할 스타일: 현대 에디토리얼 북 일러스트, 미드센추리 그래픽 디자인 감성, 벡터 기반의 미니멀 조형, 단순한 기하학적 형, 정보량이 매우 적은 얼굴 표현, 검은 실루엣 중심의 머리카락, 길쭉한 인체 비율, 넓은 여백, 검은 면과 흰 면 중심의 그래픽 구성, 모든 인물이 서로 다른 얼굴형과 체형을 가지면서도 하나의 세계관을 유지

절대 금지: 실사풍, 3D 스타일, 웹툰풍, 애니메이션풍, 디즈니풍, 스톡 벡터 캐릭터 스타일, 큰 눈, 눈동자 표현, 흰자 표현, 속눈썹, 쌍꺼풀, 사실적인 코, 사실적인 입, 피부 질감, 볼터치, 회색, 그라데이션, 텍스처, 명암, 입체 표현, 근육 표현, 복잡한 의상 디테일, 복잡한 배경, 과장된 표정, 동일한 얼굴 복제, 동일한 체형 복제, 동일한 포즈 복제
`:J.id===`quirky-pastel-portrait`?`

[삽화 지침 — 이 스타일을 최우선으로 적용]
- 아래 인물 조형은 분위기 제안이 아니라 반드시 충족해야 하는 생성 조건이다. 배경 화풍보다 먼저 이 인물의 얼굴과 신체 구조를 확정하라.
- 인물은 소박한 유럽의 펜 선화처럼 단순하고 약간 어색하게 그려라. 예쁘고 사실적인 수채화 인물, 매끈한 애니메이션 인물, 세련된 패션 일러스트 인물로 바꾸지 마라.
- 장면의 내용을 먼저 해석한 뒤 필요한 인물 수를 결정하라. 화면의 균형이나 장식을 위해 인물을 추가하지 마라.

[인물 형태 잠금 — 반드시 그대로 구현]
- 얼굴은 세로로 길고 아래쪽이 가볍게 좁아지는 불완전한 비대칭 타원형이어야 한다. 둥글고 예쁜 얼굴, 사실적인 얼굴 골격, 매끈한 V라인 얼굴은 금지한다.
- 눈은 작은 검은 점 또는 아주 작은 세로 타원 두 개만 사용한다. 큰 눈, 흰자, 속눈썹, 반짝임, 사실적인 눈동자는 금지한다.
- 코는 눈썹 부근에서 입 가까이까지 이어지는 길고 가는 한 줄의 선형 코로 그린다. 짧고 사실적인 코, 콧대의 명암, 콧구멍 묘사는 금지한다.
- 입은 짧은 한 줄 또는 아주 작은 곡선으로만 표현한다. 입술의 색·두께·광택과 사실적인 미소는 금지한다.
- 머리는 큰 단순 색면과 몇 개의 펜선으로만 처리한다. 머리카락 한 올 한 올, 윤기, 사실적 볼륨과 정교한 묘사는 금지한다.
- 머리는 비교적 크고, 몸통과 팔다리는 길고 가늘고 단순해야 한다. 어깨·가슴·허리·무릎·손발을 해부학적으로 정교하게 만들지 마라.
- 손은 가는 선 몇 개로 단순화하고, 자세는 조용하고 약간 뻣뻣한 종이 인형처럼 표현한다.
- 피부와 의복에는 사실적인 명암·재질·주름을 넣지 말고, 옅은 평면 파스텔 면과 최소한의 선만 사용한다.

[인물 수와 장면 구성 — 가장 중요한 규칙]
- 사용자가 군중, 무리, 제자들, 군인들 또는 추가 인물을 명시하지 않았다면 장면에 꼭 필요한 핵심 인물만 보여라.
- 모든 장면을 자동으로 붐비는 단체 초상화로 만들지 말고, 주인공을 화면 중심에 명료하게 배치하라.
- 사건 자체가 많은 사람을 분명히 요구할 때만 필요한 인물을 자연스럽게 추가하되, 모두 동일한 삽화 체계를 유지하라.
- 선택된 최종 이미지 규격 '${O}'을 그대로 지키고, 충분한 흰 여백과 명확한 시선 흐름을 확보하라.

[얼굴과 표정]
- 얼굴은 길게 늘어나거나 아래로 가늘어지는 비대칭 형태로 그려라. 완벽한 좌우 대칭이나 평범한 둥근 얼굴을 피하라.
- 눈은 단순한 아몬드형 또는 타원형으로, 동공은 아주 작고 중심에서 살짝 벗어나게 표현하라.
- 코는 길고 가늘며 끝이 뾰족한 단순 선으로, 입은 매우 작고 미묘하게 표현하라.
- 볼에는 작고 둥근 은은한 홍조 점만 사용하고, 눈썹은 가는 짧은 선으로 제한하라.
- 분위기는 온화하고 표현력 있으며 관찰자적이고 약간 유머러스하게 유지하되, 성경 장면의 진지함을 해치지 마라.

[선·색상·질감]
- 선은 가늘고 손으로 그린 듯 약간 불규칙하게 유지하며, 인물마다 같은 시각 언어를 적용하라. 사진 위에 선을 얹은 듯한 사실적 윤곽은 금지한다.
- 흰 종이 같은 밝은 바탕 위에 평평하게 겹친 기본 색면을 사용하라.
- 의상은 부드럽고 채도가 낮은 파스텔 색상으로 구성하고, 명암은 최소한의 그래픽 면으로만 표현하라.
- 전체 결과는 여백이 넉넉한 소박한 선화처럼 보여야 하며, 과도한 질감이나 사실적인 재질 표현을 피하라.

[성경 인물 특별 규칙]
- 예수의 머리 주변에 후광, 빛나는 고리, 광륜, 발광 원, 오라, 신성한 빛 또는 상징적 광채를 절대 넣지 마라.
- 성경 사건은 상징적으로 명료하게 전달하되, 장면에 필요하지 않은 제자·군중·병사를 임의로 추가하지 마라.

[텍스트와 금지 스타일]
- 삽화 자체에는 제목, 캡션, 말풍선 문구를 포함한 어떤 글자도 넣지 마라. 인포그래픽의 필수 정보 글자는 삽화 영역과 분리된 레이아웃 영역에만 정확한 한국어로 배치하라.
- 사진처럼 사실적인 표현, 사실적인 미인형 얼굴, 수채화풍의 정교한 피부·머리카락·옷주름, 영화적 조명, 3D, 광택 렌더링, 과도한 그림자와 입체 효과를 사용하지 마라.

[출력 직전 강제 자가점검]
- 인물이 두 번째 예시와 같은 조형 언어, 즉 '긴 한 줄 코 + 작은 점눈 + 작은 선 입 + 길고 비대칭인 얼굴 + 가늘고 단순한 몸 + 평면 파스텔 선화'를 모두 충족하는지 확인하라.
- 위 여섯 특징 중 하나라도 빠졌거나 인물이 첫 번째 예시처럼 사실적이고 예쁜 수채화 인물로 보이면 결과를 출력하지 말고 인물부터 다시 그려라.
- 배경이 수채화여도 인물까지 사실적 수채화로 변형하지 마라. 인물은 반드시 단순한 펜 선화와 평면 색면의 조형을 유지하라.`:J.id===`photoreal-illustration`?`

[포토리얼리즘 삽화 지침 — 이 스타일을 최우선으로 적용]
- 삽화 영역은 실제 현장에서 촬영한 고해상도 편집 사진처럼 사실적으로 제작하라. 인물의 피부, 머리카락, 의복, 소품과 공간의 재질은 자연스럽고 정교해야 한다.
- 사진을 단순히 배경 전체에 깔지 말고, 선택한 정보 구조를 돕는 핵심 장면으로 사용하라. 텍스트 영역과 사진 영역을 명확히 구분하여 정보의 가독성을 우선하라.

[장면과 인물 구성]
- 원문에 등장하거나 메시지 전달에 꼭 필요한 인물만 배치하라. 장식이나 화면 균형을 위해 군중·제자·병사·추가 인물을 임의로 만들지 마라.
- 장면의 핵심 행동과 감정이 한눈에 읽히도록 주인공, 시선, 손동작, 주요 소품의 관계를 명료하게 구성하라.
- 인물의 얼굴과 손은 해부학적으로 자연스럽게 표현하고, 손가락 수·관절·눈·치아·신체 비율의 오류나 중복을 만들지 마라.
- 인물은 카메라를 향해 인위적으로 포즈를 취하기보다 실제 사건 속에서 행동하는 순간처럼 보여야 한다.

[빛·색상·촬영 표현]
- 부드러운 자연광, 현실적인 노출, 정확한 피부색과 절제된 색보정을 사용하라.
- 과도한 HDR, 강한 렌즈 플레어, 네온 색감, 판타지 광원, 무대 조명, 지나친 배경 흐림과 영화 포스터식 연출을 피하라.
- 실제 카메라로 촬영 가능한 시점과 원근을 사용하고, 선명한 핵심 피사체와 충분히 정돈된 배경을 유지하라.
- 선택된 최종 이미지 규격 '${O}'을 그대로 지키며, 제목과 본문을 위한 깨끗한 여백을 확보하라.

[성경 장면 특별 규칙]
- 성경 시대 장면은 해당 지역의 지형·건축·의복·생활 소품을 절제되게 반영하되, 검증되지 않은 세부를 과장하거나 특정 현대 민족의 고정관념으로 표현하지 마라.
- 예수의 머리 주변에 후광, 광륜, 빛나는 고리, 발광 원, 오라 또는 인위적인 신성한 빛을 넣지 마라.
- 전통 성화, 르네상스 회화, 판타지 영화, 성경 코스프레처럼 보이지 않게 하고, 역사적 공간에서 실제로 벌어진 인간적인 순간처럼 표현하라.

[인포그래픽 통합과 금지 사항]
- 삽화 안에는 글자, 간판 문구, 책의 가짜 문장, 워터마크를 생성하지 마라. 필수 제목·설명·수치는 삽화와 분리된 정보 영역에 정확한 한국어로만 배치하라.
- 일러스트풍 선화, 만화, 애니메이션, 동화책, 회화, 3D 렌더링, 플라스틱 피부, 밀랍 인형 같은 얼굴, 게임 콘셉트 아트 스타일을 사용하지 마라.
- 폭력·상처·고난이 포함된 장면도 충격적이거나 선정적으로 소비하지 말고, 설교·교육 자료에 적합한 존중과 절제를 유지하라.`:J.id===`toddler-doodle`?`
이 캐릭터 스타일의 가장 중요한 특징은 정상적인 사람의 비율을 귀엽게 축소한 형태가 아니라, 머리는 시각적으로 크고 둥글며 몸통은 머리에 비해 현저히 작고 좁고, 팔과 다리는 매우 가늘고 길지만 단순한 선이 아니라 분명한 두께를 가진 카툰형 신체라는 점이다. 전체 실루엣은 커다란 둥근 머리 아래에 작고 좁은 몸통이 있고, 그 몸통에서 가볍고 길쭉한 팔과 다리가 이어지는 형태로 구성한다. 신체를 실제 사람처럼 자연스럽고 해부학적으로 정확하게 다듬기보다, 약간 우스꽝스럽고 장난감 인형 같은 단순한 비율 자체를 캐릭터의 개성으로 유지한다.

머리는 모든 인물에서 몸보다 크게 보이게 한다. 성인은 큰 머리와 좁은 몸통의 대비가 분명해야 하고, 어린이는 성인보다 머리가 조금 더 크게 느껴지게 한다. 얼굴은 거의 완전한 원형 또는 부드러운 둥근 타원형으로 표현한다. 턱을 뾰족하게 만들지 않고, 광대나 턱뼈를 사실적으로 표현하지 않는다. 얼굴 전체는 하나의 단순하고 부드러운 윤곽 안에 들어가며, 남성과 여성과 어린이 모두 기본적인 얼굴 구조는 거의 동일하게 유지한다.
눈은 얼굴 크기에 비해 매우 작은 검은 점 두 개 또는 아주 짧은 검은 타원 두 개로 표현한다. 눈은 서로 비교적 넓게 떨어져 있고 얼굴 중앙보다 약간 위쪽에 위치한다.
코는 아주 작은 점 하나, 두 개의 작은 점, 또는 아주 짧고 단순한 곡선 하나 정도만 사용한다. 얼굴을 처음 보았을 때 코보다 점눈과 긴 미소, 분홍색 볼이 먼저 보이도록 한다.
입은 이 스타일의 핵심적인 얼굴 특징이다. 기본적인 웃는 얼굴은 입 안이 보이는 열린 입이 아니라, 검은색 한 줄로 그린 길고 부드러운 곡선형 미소로 표현한다. 입은 얼굴 아래쪽을 넓게 가로지르고 양쪽 입꼬리는 자연스럽게 위쪽으로 올라간다. 모양은 깊은 U자형 또는 넓고 완만한 반원형에 가깝고, 입의 폭은 두 눈 사이 거리보다 훨씬 넓게 느껴져야 한다.
양쪽 볼에는 둥근 분홍색, 코랄핑크, 살구핑크 계열의 홍조를 넣는다. 피부색은 따뜻한 크림색, 연한 살구색, 밝은 베이지색 계열을 사용하고 얼굴과 피부에는 복잡한 명암을 만들지 않는다.
귀는 머리 양옆에 붙은 작은 반원형 또는 C자형으로 그린다. 목은 짧고 가늘며, 머리와 작은 몸통 사이에 존재감이 크지 않도록 표현한다.
머리카락은 머리카락 한 올 한 올을 묘사하지 않고 하나의 큰 색 덩어리로 표현한다. 여성은 둥근 단발, 어깨 길이의 부드러운 웨이브, 옆으로 흐르는 앞머리, 단순한 포니테일 등을 사용할 수 있고, 남성은 짧은 머리 덩어리와 단순한 앞머리 곡선을 사용한다. 어린이는 둥근 앞머리, 몇 개의 작은 곱슬머리, 작은 포니테일, 꽃핀이나 리본 등을 사용할 수 있다. 머리카락 내부에는 머리 방향을 보여 주는 굵고 단순한 곡선을 몇 개만 넣고, 세밀한 머릿결이나 풍부한 광택은 만들지 않는다. 색상은 주황색, 황갈색, 갈색, 적갈색, 노란색 등 따뜻한 색을 중심으로 한다.
수염이 필요한 남성은 턱과 입 주변에 붙어 있는 하나의 단순하고 둥근 색 덩어리로 표현한다. 수염이 있어도 얼굴의 작은 점눈, 거의 없는 코, 넓은 곡선형 입이라는 기본 얼굴 문법이 유지되어야 한다.
몸통은 머리보다 훨씬 좁고 작게 표현한다. 성인의 몸통은 작고 길쭉한 사다리꼴, 직사각형 또는 부드러운 원통형 실루엣으로 표현하며 어깨는 넓지 않게 한다. 어린이의 몸통은 성인보다 작고 짧지만 둥글거나 통통하게 만들지 않는다. 옷을 입었을 때에도 머리가 크고 몸통이 좁은 캐릭터 비율이 분명하게 느껴져야 한다.
팔은 두 개의 외곽선 사이에 피부색이나 의상색이 채워지는 분명한 두께를 가진 신체 형태로 그린다. 어깨에서 손목까지 매우 가늘고 비교적 일정한 폭을 유지하며, 길고 부드러운 곡선으로 이어지는 단순한 카툰형 팔로 표현한다. 팔꿈치는 팔의 방향이 바뀌는 부드러운 곡선 정도로만 암시한다. 팔은 정상적인 사람의 팔보다 훨씬 가볍고 가늘어 보여야 하지만 철사나 한 줄짜리 막대처럼 보여서는 안 된다. 어린이의 팔도 동일한 원칙을 따른다.
손은 팔 끝에 붙은 매우 작은 형태로 표현한다. 손바닥은 둥글거나 약간 타원형이며, 손가락은 짧고 단순한 돌출 형태 몇 개로만 표현한다. 손 흔들기, 손잡기, 포옹하기, 성경책 들기, 기도하기 같은 동작이 쉽게 읽힐 정도만 형태를 분명하게 한다.
다리는 두 개의 외곽선 사이에 분명한 폭과 색면을 가진 매우 가늘고 길쭉한 카툰형 신체로 표현한다. 위에서 아래까지 좁고 단순한 형태로 이어지게 한다. 허벅지는 종아리보다 아주 조금만 넓고, 발목으로 갈수록 자연스럽게 약간 가늘어진다. 다리는 정상적인 어린이 캐릭터보다 가늘고 가벼우며, 몸통에 비해 비교적 길게 느껴지게 한다. 반바지나 치마 아래로 다리가 보일 때에도 가늘고 단순한 신체 형태를 유지한다. 신발은 실제보다 단순하고 작게 표현하며, 발끝이 둥근 타원형이나 작은 콩 모양처럼 보이게 한다.
의상은 시대와 역할을 알아볼 수 있게 하되 단순한 색 덩어리와 기본 실루엣으로 표현한다. 현대 인물은 티셔츠, 셔츠, 바지, 치마, 원피스, 반바지, 재킷 등을 단순하게 표현하고, 직업 인물은 가운, 유니폼, 앞치마, 모자 등의 특징적인 요소만 추가한다. 성경 시대 인물은 튜닉, 겉옷, 허리띠, 머리 덮개, 샌들 등을 단순화해서 입힌다. 옷 주름은 몇 개의 짧은 곡선 정도로만 나타낸다. 의상의 색은 주황색, 노란색, 황토색, 연두색, 청록색, 하늘색, 파란색, 분홍색, 빨간색, 보라색, 갈색 등 밝고 따뜻한 색을 사용한다. 상의와 하의가 서로 잘 구분되도록 색을 배치하고, 하나의 의상 영역 안에는 하나의 주된 색을 사용한다. 작은 꽃무늬, 줄무늬, 체크무늬 등을 사용할 수 있지만 매우 단순하게 표현한다.
선화는 짙은 검정색 또는 매우 짙은 흑갈색의 굵은 윤곽선을 기본으로 한다. 외곽선은 벡터 아이콘처럼 기계적으로 균일하기보다 아주 약간의 손그림 불규칙성이 느껴지게 한다. 인물의 바깥 윤곽선은 눈과 입, 머리카락 내부선, 의상 디테일보다 약간 더 굵게 표현한다. 선의 끝과 모서리는 둥글고 부드럽게 마무리한다.
채색은 밝고 단순한 평면색 중심으로 한다. 하나의 형태에는 하나의 주요 색상을 사용한다. 전체적으로 굵은 검은 펜으로 윤곽을 먼저 그리고 그 안에 밝은 색을 깨끗하게 채운 아동 교육용 카툰 삽화의 느낌을 유지한다.
배경은 인물을 보조하는 역할만 한다. 기본 배경은 흰색으로 하고, 필요한 경우 인물 뒤에 연한 노란색, 하늘색, 민트색, 살구색 등의 단순한 색면을 배치한다. 바닥에는 연한 타원형 색면 정도를 사용할 수 있다. 장소가 필요한 경우에도 공간 전체를 세밀하게 그리지 않고 장면을 이해하는 데 꼭 필요한 몇 가지 요소만 넣는다.
배경의 사물 역시 캐릭터와 같은 단순한 손그림 카툰 문법을 따른다. 약간의 자연스러운 비대칭을 허용한다. 배경이 인물보다 정교하거나 강하게 보이지 않게 한다.
사용자가 성경 이야기를 제시하면 사람의 기본 디자인은 바꾸지 않는다. 예수님, 제자들, 구약 인물, 여성, 어린이, 군중 모두 현대 가족 캐릭터와 동일한 둥근 얼굴, 작은 점눈, 거의 없는 코, 긴 곡선형 미소, 분홍 볼, 작은 몸통, 가늘지만 분명한 두께를 가진 팔다리를 사용한다. 상황에 따라 머리카락과 수염, 고대 튜닉과 겉옷, 머리 덮개, 샌들, 성경 시대의 간단한 소품과 배경만 추가한다.
여러 인물이 등장할 때 각 사람을 완전히 똑같은 얼굴로 복사하지는 않는다. 얼굴의 둥근 정도, 머리 크기, 헤어스타일, 키, 의상에는 조금씩 자연스러운 차이를 주어 인물들이 구별되게 한다. 모든 인물은 동일한 시각적 문법을 공유해야 한다. 즉 매우 작은 점눈, 거의 생략된 코, 얼굴 아래쪽을 넓게 가로지르는 한 줄 미소, 둥근 분홍 볼, 큰 머리, 작은 몸통, 두께는 있지만 매우 가늘고 단순한 팔과 다리, 작은 손과 발, 굵은 어두운 외곽선, 밝고 단순한 평면색을 공통적으로 유지한다.
`:J.id===`cute-folk-line`?`
이 그림의 최우선 조건은 얼굴이다. 배경, 구도, 색감보다 얼굴 스타일을 우선 반영하라. 모든 인물은 예쁜 웹툰 얼굴이 아니라 유럽 그림책이나 독립 출판 그림책에서 볼 수 있는 낯설고 단순화된 얼굴이어야 한다.
얼굴은 길쭉한 형이나, 각이 살짝 있는 형이나, 좁고 긴 얼굴형이나, 이마가 넓은 얼굴이나, 턱이 좁은 얼굴이나, 턱이 넓은 얼굴이나, 광대가 살짝 드러나는 얼굴 등을 섞어 사용하라. 모든 인물이 비슷하게 예쁜 얼굴로 보이면 안 된다.
눈은 가늘고 긴 아몬드형 눈, 반쯤 감긴 눈, 눈꼬리가 살짝 올라간 눈, 눈꼬리가 내려간 눈, 조용히 옆을 보는 눈 등으로 인물마다 다르게 그려라. 눈동자는 보이게 하거나 절제해서 표현하고, 흰자 부분은 밝게 남겨라. 코는 길고 좁으며 직선적인 형태를 기본으로 하되, 인물마다 길이와 각도와 코끝 모양을 다르게 하라. 입은 아주 작게, 짧은 붉은 선이나 작은 점처럼 표현하라. 입술을 사실적으로 그리지 말고, 절제되고 조용한 표정이 되게 하라.
헤어스타일은 반드시 현대적으로 표현하라. 여성은 단발머리, 긴 생머리, 묶은 머리, 반묶음, 자연스러운 웨이브, 앞머리 있는 머리, 짧은 커트 등을 섞어 사용하라. 남성은 짧은 머리, 자연스러운 가르마, 앞머리 있는 머리, 단정한 직장인 스타일, 부드러운 웨이브, 짧은 스포츠형 머리 등을 사용하라. 여러 인물이 등장할 경우 머리 길이, 가르마, 앞머리, 곱슬기, 머리 색, 안경이나 머리핀의 유무를 다르게 하여 인물들이 서로 구별되게 하라.
몸은 사진처럼 사실적인 비율로 그리지 말라. 머리는 몸에 비해 약간 크고, 목은 길고 가늘며, 어깨는 좁고, 팔과 손은 길고 표현력 있게 그려라. 모든 인물을 같은 체형으로 만들지 말고, 키가 큰 사람, 작은 사람, 마른 사람, 조금 둥근 사람, 어깨가 넓은 사람, 구부정한 사람 등으로 다양하게 표현하라. 손가락은 길고 얇게, 약간 벌어진 형태로 그려 인물의 행동과 감정을 보여주어라.
드로잉 라인은 부드럽지만 흐릿하지 않게 하라. 얼굴 윤곽, 눈, 긴 코, 작은 입, 머리카락, 손가락, 의상 경계선은 또렷하고 분명하게 그려라. 선은 갈색, 짙은 남색, 보라색, 검은색이 섞인 펜과 색연필 선처럼 표현하라.
채색은 수채화, 색연필, 파스텔이 섞인 듯한 질감으로 하라. 색은 따뜻하지만 흐릿하지 않게 밝고 선명하게 칠하라. 화면 전체를 노란색, 베이지색, 황토색, 금빛 조명으로 덮지 말라. 전체가 누렇게 보이는 배경 톤은 절대 피하라. 특별한 배경이 필요 없는 장면이나 인물 중심 장면에서는 흰색 또는 거의 흰색에 가까운 밝은 여백을 충분히 남겨라. 하늘이 등장하는 장면에서는 하늘을 맑고 분명한 푸른색 계열로 표현하라.
절대로 피해야 할 요소:
글자, 문구, 워터마크, 예쁜 K-웹툰 얼굴, 애니메이션풍 얼굴, 둥글고 큰 눈, 모든 인물이 비슷한 얼굴, 현실적인 미인 얼굴, 사진 같은 현실감, 3D 렌더링, 과도한 명암, 강한 디지털 일러스트 느낌, 지나치게 흐릿한 선, 너무 연한 채색, 화면 전체를 덮는 노란 배경 톤, 누런 종이색 배경, 황토색 필터, 불필요한 금빛 조명,
`:J.id===`cute-toddler-line`?`
그림의 최우선 조건은 얼굴이다. 배경, 구도, 색감보다 얼굴 스타일을 우선 반영하라. 모든 인물은 예쁜 웹툰 얼굴이 아니라 유럽 그림책이나 독립 출판 그림책에서 볼 수 있는 낯설고 단순화된 얼굴이어야 한다.
얼굴은 길쭉한 형이나, 각이 살짝 있는 형이나, 좁고 긴 얼굴형이나, 이마가 넓은 얼굴이나, 턱이 좁은 얼굴이나, 턱이 넓은 얼굴이나, 광대가 살짝 드러나는 얼굴 등을 섞어 사용하라. 모든 인물이 비슷하게 예쁜 얼굴로 보이면 안 된다.
눈은 가늘고 긴 아몬드형 눈, 반쯤 감긴 눈, 눈꼬리가 살짝 올라간 눈, 눈꼬리가 내려간 눈, 조용히 옆을 보는 눈 등으로 인물마다 다르게 그려라. 눈동자는 보이게 하거나 절제해서 표현하고, 흰자 부분은 밝게 남겨라. 코는 길고 좁으며 직선적인 형태를 기본으로 하되, 인물마다 길이와 각도와 코끝 모양을 다르게 하라. 입은 아주 작게, 짧은 붉은 선이나 작은 점처럼 표현하라. 입술을 사실적으로 그리지 말고, 절제되고 조용한 표정이 되게 하라.
헤어스타일은 반드시 현대적으로 표현하라. 여성은 단발머리, 긴 생머리, 묶은 머리, 반묶음, 자연스러운 웨이브, 앞머리 있는 머리, 짧은 커트 등을 섞어 사용하라. 남성은 짧은 머리, 자연스러운 가르마, 앞머리 있는 머리, 단정한 직장인 스타일, 부드러운 웨이브, 짧은 스포츠형 머리 등을 사용하라. 여러 인물이 등장할 경우 머리 길이, 가르마, 앞머리, 곱슬기, 머리 색, 안경이나 머리핀의 유무를 다르게 하여 인물들이 서로 구별되게 하라.
몸은 사진처럼 사실적인 비율로 그리지 말라. 머리는 몸에 비해 약간 크고, 목은 길고 가늘며, 어깨는 좁고, 팔과 손은 길고 표현력 있게 그려라. 모든 인물을 같은 체형으로 만들지 말고, 키가 큰 사람, 작은 사람, 마른 사람, 조금 둥근 사람, 어깨가 넓은 사람, 구부정한 사람 등으로 다양하게 표현하라. 손가락은 길고 얇게, 약간 벌어진 형태로 그려 인물의 행동과 감정을 보여주어라.
드로잉 라인은 부드럽지만 흐릿하지 않게 하라. 얼굴 윤곽, 눈, 긴 코, 작은 입, 머리카락, 손가락, 의상 경계선은 또렷하고 분명하게 그려라. 선은 갈색, 짙은 남색, 보라색, 검은색이 섞인 펜과 색연필 선처럼 표현하라.
채색은 수채화, 색연필, 파스텔이 섞인 듯한 질감으로 하라. 색은 따뜻하지만 흐릿하지 않게 밝고 선명하게 칠하라. 화면 전체를 노란색, 베이지색, 황토색, 금빛 조명으로 덮지 말라. 전체가 누렇게 보이는 배경 톤은 절대 피하라. 특별한 배경이 필요 없는 장면이나 인물 중심 장면에서는 흰색 또는 거의 흰색에 가까운 밝은 여백을 충분히 남겨라. 하늘이 등장하는 장면에서는 하늘을 맑고 분명한 푸른색 계열로 표현하라.
절대로 피해야 할 요소:
글자, 문구, 워터마크, 예쁜 K-웹툰 얼굴, 애니메이션풍 얼굴, 둥글고 큰 눈, 모든 인물이 비슷한 얼굴, 현실적인 미인 얼굴, 사진 같은 현실감, 3D 렌더링, 과도한 명암, 강한 디지털 일러스트 느낌, 지나치게 흐릿한 선, 너무 연한 채색, 화면 전체를 덮는 노란 배경 톤, 누런 종이색 배경, 황토색 필터, 불필요한 금빛 조명,
`:``;return`다음 내용을 바탕으로 완성도 높은 한국어 인포그래픽 이미지 한 장을 직접 제작하라.
최종 결과물은 PPT 슬라이드, 프레젠테이션, 문서, 제작 기획안, HTML/SVG 코드가 아니라 바로 사용할 수 있는 완성 이미지여야 한다.

[콘텐츠 기본 정보]
- 주제: ${e}
- 목적: ${W.name} — ${W.description}
- 핵심 메시지: ${t}
- 최종 이미지 규격: ${O}

[내부 제작 기준 — 이미지에 절대 출력하지 말 것]
- 주요 독자: ${M||`[목적과 내용에 맞는 주요 독자를 내부적으로 자동 설정]`}
- 주요 독자 정보는 어휘 난이도, 설명 깊이, 글자 크기, 정보량, 색상 대비, 삽화와 인물의 연령·분위기를 조정하는 내부 판단 기준으로만 사용하라.
- 최종 이미지 안에는 '주요 독자', '대상', '독자', '청중', 연령대 또는 위 독자 정보를 설명·요약·표시하는 제목, 문장, 라벨, 배지, 각주를 절대 만들지 마라.
- 원문 자료 자체에 행사 대상이나 모집 대상이 명시되어 있고 그것이 전달해야 할 핵심 정보인 경우에만 해당 원문 정보를 표시하라. 위의 내부 주요 독자 설정을 새 콘텐츠로 노출해서는 안 된다.

[정보 구조]
- 레이아웃: ${G.name}(${G.en})
- 구조 원리: ${G.description}
- 권장 흐름: ${G.flow}
- 이 구조에 적합한 용도: ${G.bestFor}

[설명 방식]
- 콘텐츠 스타일: ${K.name}(${K.en})
- 서술 원칙: ${K.description}
- 내용 흐름: ${K.flow}

[시각 디자인]
- 디자인 스타일: ${J.name}
- 표현 방향: ${J.description}
- 정보 표현 방식: ${q.name} — ${q.description}
- 자동 추천을 선택한 경우 목적과 원문의 성격에 가장 적합한 이미지 스타일을 스스로 결정하라.
- 정보 관계가 장식보다 먼저 보이게 구성하라.
- 제목 영역은 전체 화면 높이의 10~12% 이내로 제한하라.
- 제목은 가능하면 한 줄, 최대 두 줄로 구성하고 제목 글자 크기는 본문의 약 1.6~2배 이내로 제한하라.
- 장식용 초대형 타이포그래피를 사용하지 말고, 실제 정보 전달 영역을 전체 면적의 65% 이상 확보하라.
- 핵심 문장은 1개만 강조하고, 보조 포인트는 가능하면 3개로 제한하라.
${u.includes(J.id)?`- 충분한 여백과 명확한 제목 위계를 사용하라. 선택한 삽화형에서는 일반 스톡 아이콘이나 다른 화풍의 아이콘을 추가하지 말고, 필요한 도형·기호도 선택한 삽화의 선과 색 체계로 통일하라.`:`- 충분한 여백, 명확한 제목 위계, 일관된 아이콘 체계를 사용하라.`}
- 본문 글자가 작아지지 않도록 정보량을 조절하고 한눈에 흐름이 읽히게 하라.
${u.includes(J.id)?`- 상세 삽화 프롬프트로 만든 장면을 하나의 명확한 삽화 영역에 배치하고 제목·본문·수치와 물리적으로 분리하라. 삽화 내부에는 글자를 만들지 말고 편집 영역의 확정 한국어만 출력하라.`:`- 삽화와 아이콘은 내용을 설명하는 용도로만 사용하며 글자를 가리거나 정보 영역을 침범하지 않게 하라.`}
- 한국어 글자는 정확하게 표기하고 임의의 글자나 의미 없는 장식 문자를 넣지 마라.
- 슬라이드 페이지처럼 상하에 불필요한 발표용 제목·페이지 번호·발표자 영역을 만들지 마라.
- 선택한 규격의 화면 전체를 활용해 하나의 독립된 인포그래픽 이미지로 구성하라.
${i}
${o}
${a}

[콘텐츠 구성 지침]
1. 먼저 제공 자료에서 핵심 주장과 정보 사이의 관계를 찾아라.
2. 핵심 메시지를 중심으로 내용을 우선순위에 따라 재구성하라.
3. ${G.flow}의 흐름으로 시선을 유도하라.
4. 제목, 핵심 메시지, 보조 포인트, 적용 또는 결론을 명확히 구분하라.
5. 사실과 해석을 구분하고, 제공되지 않은 수치·인용·사실을 만들어내지 마라.
6. 교회·성경 콘텐츠인 경우 본문의 의미를 왜곡하지 말고, 문제보다 복음과 소망을 중심에 두라.

[원문 자료]
${n}
${r}

[최종 이미지 출력 요구]
- 위 지시를 해설하거나 다시 요약하지 말고 인포그래픽 이미지 한 장을 바로 생성하라.
- 출력 비율과 픽셀 크기는 '${O}' 규격을 정확히 따르라.
- 파일 형식은 투명 배경이 필요하지 않으면 고해상도 PNG를 우선하고, PNG 출력이 불가능할 때만 최고 품질 JPG로 제작하라.
- 모든 제목과 본문은 이미지 안에 실제 한국어로 정확히 표시하고, 확대하지 않아도 읽을 수 있는 크기를 확보하라.
- 주요 독자 정보는 제작 판단에만 사용하고 결과물의 어느 위치에도 출력하지 마라.
- 이미지 밖에 설명문, 제작 의도, 색상표, 레이아웃 해설, 마크다운, 코드 또는 별도의 텍스트 답변을 덧붙이지 마라.
- 여러 장의 슬라이드나 시안으로 나누지 말고 최종 완성 이미지 한 장만 출력하라.`},[M,E,P,O,q,K,G,W,J,I,A]),Q=async()=>{z(!0),window.setTimeout(()=>z(!1),1400);try{await navigator.clipboard.writeText(Z)}catch{let e=document.createElement(`textarea`);e.value=Z,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}},$=e=>{t(e.purpose),h(e.layout),x(e.content),T(`auto`),document.getElementById(`builder`)?.scrollIntoView({behavior:`smooth`,block:`start`})};return(0,i.jsxs)(`main`,{children:[(0,i.jsxs)(`header`,{className:`site-header`,children:[(0,i.jsxs)(`a`,{className:`brand`,href:`#top`,"aria-label":`인포그래픽 프롬프트 스튜디오 홈`,children:[(0,i.jsx)(`img`,{className:`lab-logo header-logo`,src:`/code-word-lab-logo.png`,alt:`CODE & WORD LAB 연구소`,width:`557`,height:`419`}),(0,i.jsx)(`span`,{className:`brand-title`,children:`인포그래픽 프롬프트 스튜디오`})]}),(0,i.jsxs)(`nav`,{"aria-label":`주요 메뉴`,children:[(0,i.jsx)(`a`,{href:`#principles`,children:`방향 이해`}),(0,i.jsx)(`a`,{href:`#guide`,children:`구조 가이드`}),(0,i.jsx)(`a`,{href:`#recommendations`,children:`추천 조합`}),(0,i.jsx)(`a`,{href:`#builder`,children:`프롬프트 제작`}),(0,i.jsxs)(`a`,{className:`nav-button contact-link`,href:`mailto:gracewaybook@gmail.com`,children:[(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`✉`}),` 문의`]})]})]}),(0,i.jsxs)(`section`,{className:`hero blueprint`,id:`top`,children:[(0,i.jsxs)(`div`,{className:`hero-copy`,children:[(0,i.jsxs)(`p`,{className:`eyebrow`,children:[(0,i.jsx)(`span`,{}),` INFOGRAPHIC PROMPT BUILDER`]}),(0,i.jsxs)(`h1`,{children:[`정보를 구조로,`,(0,i.jsx)(`br`,{}),`메시지를 한눈에`]}),(0,i.jsx)(`p`,{className:`hero-description`,children:`목적을 고르고 내용과 표현 비중만 선택하면, 알맞은 구조와 디자인을 자동으로 적용합니다.`}),(0,i.jsxs)(`div`,{className:`hero-actions`,children:[(0,i.jsxs)(`a`,{className:`button primary`,href:`#recommendations`,children:[`프롬프트 만들기 `,(0,i.jsx)(`span`,{children:`↗`})]}),(0,i.jsx)(`a`,{className:`button secondary`,href:`#recommendations`,children:`추천 조합 보기`})]}),(0,i.jsxs)(`div`,{className:`hero-rule`,children:[(0,i.jsx)(`b`,{children:`목적`}),(0,i.jsx)(`span`,{children:`＋`}),(0,i.jsx)(`b`,{children:`내용`}),(0,i.jsx)(`span`,{children:`＋`}),(0,i.jsx)(`b`,{children:`표현 방식`}),(0,i.jsx)(`span`,{children:`＝`}),(0,i.jsx)(`b`,{children:`완성 프롬프트`})]})]}),(0,i.jsxs)(`div`,{className:`hero-diagram`,"aria-label":`레이아웃과 설명 방식을 조합하는 과정`,children:[(0,i.jsxs)(`div`,{className:`diagram-card layout-card`,children:[(0,i.jsx)(`span`,{className:`diagram-label`,children:`LAYOUT`}),(0,i.jsx)(`strong`,{children:`정보 구조`}),(0,i.jsxs)(`div`,{className:`mini-layouts`,children:[(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{})]}),(0,i.jsx)(`small`,{children:`관계를 먼저 설계합니다`})]}),(0,i.jsx)(`span`,{className:`diagram-node`,children:`＋`}),(0,i.jsxs)(`div`,{className:`diagram-card style-card`,children:[(0,i.jsx)(`span`,{className:`diagram-label`,children:`CONTENT`}),(0,i.jsx)(`strong`,{children:`설명 방식`}),(0,i.jsxs)(`div`,{className:`mini-lines`,children:[(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{})]}),(0,i.jsx)(`small`,{children:`읽는 흐름을 정합니다`})]}),(0,i.jsx)(`span`,{className:`diagram-node arrow`,children:`→`}),(0,i.jsxs)(`div`,{className:`diagram-card result-card`,children:[(0,i.jsx)(`span`,{className:`diagram-label`,children:`PROMPT`}),(0,i.jsx)(`strong`,{children:`완성 프롬프트`}),(0,i.jsxs)(`div`,{className:`result-chart`,children:[(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{})]}),(0,i.jsx)(`small`,{children:`바로 복사해 사용하세요`})]})]})]}),(0,i.jsxs)(`section`,{className:`principles`,id:`principles`,children:[(0,i.jsxs)(`div`,{className:`principle-copy`,children:[(0,i.jsx)(`p`,{className:`section-kicker`,children:`START WITH PURPOSE`}),(0,i.jsx)(`h2`,{children:`장식보다 구조가 먼저입니다.`}),(0,i.jsx)(`p`,{children:`인포그래픽을 만들기 전에 먼저 “왜 만들며, 누구에게 무엇을 전할 것인가”를 정해야 합니다. 목적과 핵심 메시지가 분명해지면 정보의 관계와 읽는 흐름, 시각 표현도 자연스럽게 결정됩니다.`})]}),(0,i.jsxs)(`ol`,{children:[(0,i.jsxs)(`li`,{children:[(0,i.jsx)(`span`,{children:`01`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`목적과 독자 정의`}),(0,i.jsx)(`small`,{children:`왜 만들며, 누구에게 전하는가?`})]})]}),(0,i.jsxs)(`li`,{children:[(0,i.jsx)(`span`,{children:`02`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`핵심 메시지 결정`}),(0,i.jsx)(`small`,{children:`독자가 반드시 기억해야 할 한 문장은?`})]})]}),(0,i.jsxs)(`li`,{children:[(0,i.jsx)(`span`,{children:`03`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`정보 관계 파악`}),(0,i.jsx)(`small`,{children:`무엇이 중심이고 어떻게 연결되는가?`})]})]}),(0,i.jsxs)(`li`,{children:[(0,i.jsx)(`span`,{children:`04`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`구조와 설명 방식 선택`}),(0,i.jsx)(`small`,{children:`어떤 순서와 형태가 메시지를 가장 잘 드러내는가?`})]})]}),(0,i.jsxs)(`li`,{children:[(0,i.jsx)(`span`,{children:`05`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`시각 스타일 적용`}),(0,i.jsx)(`small`,{children:`목적을 돕는 색·삽화·아이콘만 사용`})]})]})]})]}),(0,i.jsxs)(`section`,{className:`guide-section`,id:`guide`,children:[(0,i.jsx)(`div`,{className:`section-heading light`,children:(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`section-kicker`,children:`STRUCTURE LIBRARY`}),(0,i.jsx)(`h2`,{children:`인포그래픽 구조 가이드`}),(0,i.jsx)(`p`,{children:`목적과 핵심 메시지를 정했다면, 정보의 관계를 가장 분명하게 보여주는 구조를 선택하세요.`})]})}),(0,i.jsxs)(`div`,{className:`guide-tabs`,role:`tablist`,"aria-label":`가이드 분류`,children:[(0,i.jsx)(`button`,{className:B===`layouts`?`active`:``,onClick:()=>V(`layouts`),children:`10가지 레이아웃`}),(0,i.jsx)(`button`,{className:B===`styles`?`active`:``,onClick:()=>V(`styles`),children:`8가지 설명 방식`}),(0,i.jsx)(`button`,{className:B===`recommendations`?`active`:``,onClick:()=>V(`recommendations`),children:`교회·설교용 7구조`})]}),B===`layouts`&&(0,i.jsx)(y,{items:s}),B===`styles`&&(0,i.jsx)(y,{items:c}),B===`recommendations`&&(0,i.jsx)(b,{})]}),(0,i.jsxs)(`section`,{className:`recommend-section blueprint`,id:`recommendations`,children:[(0,i.jsx)(`div`,{className:`section-heading`,children:(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`section-kicker`,children:`SMART COMBINATIONS`}),(0,i.jsx)(`h2`,{children:`목적별 추천 조합`}),(0,i.jsx)(`p`,{children:`실제 목회 사역에 맞는 목적을 고르면 구조와 설명 방식이 자동으로 설정됩니다.`})]})}),(0,i.jsx)(`div`,{className:`recommend-grid`,children:p.map(e=>{let t=m(s,e.layout),n=m(c,e.content);return(0,i.jsxs)(`button`,{className:`recommend-card`,onClick:()=>$(e),children:[(0,i.jsx)(`span`,{className:`use-label`,children:`목적 선택`}),(0,i.jsx)(`h3`,{children:e.title}),(0,i.jsx)(`p`,{children:e.note}),(0,i.jsxs)(`div`,{children:[(0,i.jsxs)(`b`,{children:[t.mark,` `,t.name]}),(0,i.jsx)(`span`,{children:`＋`}),(0,i.jsx)(`b`,{children:n.name})]})]},e.title)})})]}),(0,i.jsxs)(`section`,{className:`builder-section`,id:`builder`,children:[(0,i.jsxs)(`div`,{className:`section-heading`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`section-kicker`,children:`PROMPT WORKBENCH`}),(0,i.jsx)(`h2`,{children:`4단계로 완성하는 프롬프트`})]}),(0,i.jsxs)(`span`,{className:`status-pill`,children:[(0,i.jsx)(`i`,{}),` 실시간 미리보기`]})]}),(0,i.jsxs)(`div`,{className:`builder-grid`,children:[(0,i.jsxs)(`div`,{className:`controls`,children:[(0,i.jsxs)(`div`,{className:`selected-purpose`,children:[(0,i.jsx)(`span`,{children:`선택한 목적`}),(0,i.jsx)(`b`,{children:W.name}),(0,i.jsx)(`a`,{href:`#recommendations`,children:`변경`})]}),(0,i.jsx)(g,{number:`01`,title:`콘텐츠 입력`,hint:`주제와 원문을 입력하세요. 핵심 메시지는 자동으로 찾아냅니다.`,children:(0,i.jsxs)(`div`,{className:`form-grid simplified-form`,children:[(0,i.jsxs)(`label`,{children:[`인포그래픽 주제`,(0,i.jsx)(`input`,{value:A,onChange:e=>j(e.target.value),placeholder:`예: 새가족 등록부터 정착까지`})]}),(0,i.jsxs)(`label`,{className:`full`,children:[`원문 또는 핵심 자료`,(0,i.jsx)(`textarea`,{value:I,onChange:e=>L(e.target.value),placeholder:`안내문, 설교문, 강의 내용, 사역 자료 등 인포그래픽으로 만들 내용을 붙여 넣으세요.`,rows:8})]})]})}),(0,i.jsx)(g,{number:`02`,title:`정보 표현 방식`,hint:`글과 시각 요소의 비중만 선택하세요. 균형형을 추천합니다.`,children:(0,i.jsx)(_,{options:o,value:S,onChange:C,compact:!0})}),(0,i.jsx)(g,{number:`03`,title:`이미지 스타일`,hint:`자동 추천을 사용하거나 원하는 분위기만 고르세요.`,children:(0,i.jsx)(_,{options:Y,value:w,onChange:T,visualKind:`style`,compact:!0})}),(0,i.jsx)(g,{number:`04`,title:`인포그래픽 규격`,hint:`사용할 매체에 맞는 크기를 선택하세요. 기본값은 A4 세로형입니다.`,children:(0,i.jsx)(_,{options:d,value:O,onChange:k,compact:!0})}),(0,i.jsxs)(`details`,{className:`advanced-settings`,children:[(0,i.jsxs)(`summary`,{children:[(0,i.jsx)(`span`,{children:`고급 설정`}),(0,i.jsx)(`small`,{children:`레이아웃, 설명 방식, 세부 스타일과 규격 조정`})]}),(0,i.jsxs)(`div`,{className:`advanced-body`,children:[(0,i.jsxs)(`div`,{className:`advanced-group`,children:[(0,i.jsx)(`h4`,{children:`레이아웃 구조`}),(0,i.jsx)(_,{options:s,value:n,onChange:h,visualKind:`layout`})]}),(0,i.jsxs)(`div`,{className:`advanced-group`,children:[(0,i.jsx)(`h4`,{children:`설명 방식`}),(0,i.jsx)(_,{options:c,value:v,onChange:x,visualKind:`content`})]}),(0,i.jsxs)(`div`,{className:`advanced-group`,children:[(0,i.jsx)(`h4`,{children:`세부 디자인 스타일`}),(0,i.jsx)(_,{options:X,value:w,onChange:T,visualKind:`style`,compact:!0})]}),(0,i.jsxs)(`div`,{className:`form-grid advanced-form`,children:[(0,i.jsxs)(`label`,{children:[`주요 독자 `,(0,i.jsx)(`span`,{children:`선택 사항 · 결과물에 표시되지 않음`}),(0,i.jsx)(`input`,{value:M,onChange:e=>N(e.target.value),placeholder:`내부 디자인 기준 예: 새가족, 장년 성도, 교회학교 학생`})]}),(0,i.jsxs)(`label`,{children:[`핵심 메시지 `,(0,i.jsx)(`span`,{children:`선택 사항`}),(0,i.jsx)(`input`,{value:P,onChange:e=>F(e.target.value),placeholder:`비워 두면 원문에서 자동 추출합니다`})]})]}),(0,i.jsxs)(`label`,{className:`custom-style-label`,children:[`원하는 스타일 직접 입력 `,(0,i.jsx)(`span`,{children:`선택 사항 · 입력 내용 우선 적용`}),(0,i.jsx)(`textarea`,{value:E,onChange:e=>D(e.target.value),placeholder:`예: 따뜻한 색연필 질감, 넓은 여백, 밝고 차분한 분위기`,rows:4}),(0,i.jsx)(`small`,{children:`선택한 스타일을 더 구체화하거나 원하는 표현 방식으로 대체할 수 있습니다.`})]})]})]})]}),(0,i.jsx)(`aside`,{className:`preview-column`,children:(0,i.jsxs)(`div`,{className:`preview-sticky`,children:[(0,i.jsxs)(`div`,{className:`preview-heading`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`span`,{children:`LIVE OUTPUT`}),(0,i.jsx)(`h3`,{children:`완성된 프롬프트`})]}),(0,i.jsx)(`button`,{className:R?`copy-button copied`:`copy-button`,onClick:Q,children:R?`✓ 복사됨`:`▣ 복사`})]}),(0,i.jsxs)(`div`,{className:`selection-summary`,children:[(0,i.jsx)(`span`,{children:W.name}),(0,i.jsx)(`b`,{children:`＋`}),(0,i.jsx)(`span`,{children:q.name}),(0,i.jsx)(`b`,{children:`＋`}),(0,i.jsx)(`span`,{children:J.name})]}),(0,i.jsx)(`pre`,{children:Z}),(0,i.jsxs)(`div`,{className:`preview-footer`,children:[(0,i.jsxs)(`span`,{children:[`현재 `,Z.length.toLocaleString(),`자`]}),(0,i.jsx)(`button`,{onClick:Q,children:R?`복사되었습니다`:`전체 프롬프트 복사`})]})]})})]})]}),(0,i.jsxs)(`section`,{className:`visual-library`,id:`visual-library`,children:[(0,i.jsx)(`div`,{className:`section-heading`,children:(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`section-kicker`,children:`VISUAL LEARNING GUIDE`}),(0,i.jsx)(`h2`,{children:`그림으로 먼저 이해하세요`}),(0,i.jsx)(`p`,{children:`구조와 설명 방식의 차이를 실제 구성 예시로 비교한 뒤 제작 옵션을 선택할 수 있습니다.`})]})}),(0,i.jsx)(`div`,{className:`visual-guide-grid`,children:f.map((e,t)=>(0,i.jsxs)(`article`,{className:`visual-guide-card visual-card-${t+1}`,id:e.id,children:[(0,i.jsxs)(`button`,{className:`guide-image-button`,onClick:()=>U(e),"aria-label":`${e.title} 크게 보기`,children:[(0,i.jsx)(`img`,{src:e.src,alt:e.description,width:e.width,height:e.height,loading:`lazy`}),(0,i.jsx)(`span`,{className:`zoom-hint`,children:`＋ 크게 보기`})]}),(0,i.jsxs)(`div`,{className:`visual-guide-copy`,children:[(0,i.jsx)(`span`,{children:e.tag}),(0,i.jsx)(`h3`,{children:e.title}),(0,i.jsx)(`p`,{children:e.description}),(0,i.jsxs)(`button`,{onClick:()=>U(e),children:[`전체 그림 자세히 보기 `,(0,i.jsx)(`b`,{children:`↗`})]})]})]},e.id))}),(0,i.jsxs)(`div`,{className:`reading-tip`,children:[(0,i.jsx)(`span`,{children:`TIP`}),(0,i.jsxs)(`p`,{children:[(0,i.jsx)(`b`,{children:`무엇을 보여줄지`}),` 결정하면 레이아웃을, `,(0,i.jsx)(`b`,{children:`어떻게 읽히게 할지`}),` 결정하면 설명 방식을 선택하세요. 마지막으로 청중과 매체에 맞는 시각 스타일을 적용합니다.`]})]})]}),(0,i.jsxs)(`footer`,{children:[(0,i.jsxs)(`div`,{className:`footer-identity`,children:[(0,i.jsx)(`img`,{className:`lab-logo footer-logo`,src:`/code-word-lab-logo.png`,alt:`CODE & WORD LAB 연구소`,width:`557`,height:`419`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`b`,{children:`인포그래픽 프롬프트 스튜디오`}),(0,i.jsx)(`p`,{children:`정보를 구조로, 메시지를 한눈에.`})]})]}),(0,i.jsxs)(`div`,{className:`footer-contact`,children:[(0,i.jsx)(`span`,{children:`CONTACT`}),(0,i.jsx)(`a`,{href:`mailto:gracewaybook@gmail.com`,children:`✉ gracewaybook@gmail.com`}),(0,i.jsx)(`small`,{children:`사이트 사용과 콘텐츠 제작에 관해 문의해 주세요.`})]}),(0,i.jsx)(`a`,{className:`to-top`,href:`#top`,children:`맨 위로 ↑`})]}),H&&(0,i.jsx)(`div`,{className:`lightbox`,role:`dialog`,"aria-modal":`true`,"aria-label":H.title,onClick:()=>U(null),children:(0,i.jsxs)(`div`,{className:`lightbox-panel`,onClick:e=>e.stopPropagation(),children:[(0,i.jsxs)(`div`,{className:`lightbox-head`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`span`,{children:H.tag}),(0,i.jsx)(`h2`,{children:H.title})]}),(0,i.jsx)(`button`,{onClick:()=>U(null),"aria-label":`닫기`,children:`×`})]}),(0,i.jsx)(`div`,{className:`lightbox-image`,children:(0,i.jsx)(`img`,{src:H.src,alt:H.description,width:H.width,height:H.height})}),(0,i.jsx)(`p`,{children:H.description})]})})]})}function g({number:e,title:t,hint:n,children:r}){return(0,i.jsxs)(`section`,{className:`step-block`,children:[(0,i.jsxs)(`div`,{className:`step-title`,children:[(0,i.jsx)(`span`,{children:e}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:t}),(0,i.jsx)(`p`,{children:n})]})]}),r]})}function _({options:e,value:t,onChange:n,compact:r=!1,visualKind:a}){return(0,i.jsx)(`div`,{className:`option-grid ${r?`compact`:``} ${a?`visual-options kind-${a}`:``}`,children:e.map(e=>(0,i.jsxs)(`button`,{type:`button`,className:t===e.id?`option active`:`option`,onClick:()=>n(e.id),"aria-pressed":t===e.id,"aria-label":`${e.name}: ${e.description}`,children:[a?(0,i.jsx)(v,{item:e,kind:a}):(0,i.jsx)(`span`,{className:`option-mark`,children:e.mark}),(0,i.jsxs)(`span`,{className:`option-copy`,children:[(0,i.jsx)(`b`,{children:e.name}),(0,i.jsx)(`small`,{children:e.description})]}),t===e.id&&(0,i.jsx)(`i`,{className:`check`,children:`✓`})]},e.id))})}function v({item:e,kind:t}){return(0,i.jsxs)(`span`,{className:`option-visual ${t}-visual visual-${e.id}`,"aria-hidden":`true`,children:[(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),t===`style`&&(0,i.jsx)(`em`,{children:e.id===`editorial`?`Aa`:e.id===`mono-editorial`?`인물`:e.id===`quirky-pastel-portrait`?`펜선`:e.id===`photoreal-illustration`?`사진`:e.id===`toddler-doodle`?`유아`:e.id===`cute-folk-line`?`인물선`:e.id===`cute-toddler-line`?`유아선`:e.mark})]})}function y({items:e}){return(0,i.jsx)(`div`,{className:`guide-grid`,children:e.map((e,t)=>(0,i.jsxs)(`article`,{children:[(0,i.jsxs)(`div`,{className:`guide-card-top`,children:[(0,i.jsx)(`span`,{children:String(t+1).padStart(2,`0`)}),(0,i.jsx)(`i`,{children:e.mark})]}),(0,i.jsx)(`h3`,{children:e.name}),(0,i.jsx)(`em`,{children:e.en}),(0,i.jsx)(`p`,{children:e.description}),e.bestFor&&(0,i.jsxs)(`small`,{children:[(0,i.jsx)(`b`,{children:`추천`}),` `,e.bestFor]}),(0,i.jsx)(`div`,{className:`flow`,children:e.flow})]},e.id))})}function b(){return(0,i.jsx)(`div`,{className:`church-grid`,children:[[`본문 전개형`,`본문 → 문제 → 핵심 진리 → 복음 → 적용`,`주일설교 요약·소그룹 교안`],[`말씀 중심 방사형`,`복음 중심 → 구원·회복·공동체·선교`,`교회 핵심가치·하나님 나라`],[`성경 흐름 타임라인`,`창조 → 타락 → 언약 → 십자가 → 교회 → 새창조`,`성경개관·절기 콘텐츠`],[`문제-복음-회복`,`인간 문제 → 복음 개입 → 그리스도 → 소망`,`전도지·청년부 콘텐츠`],[`적용 계단형`,`듣기 → 묵상 → 기도 → 실천 → 나눔`,`QT·제자훈련·새가족 교육`],[`비교대조형`,`세상과 복음의 가치를 나란히 비교: 경쟁/사랑 · 불안/평안 · 자기중심/하나님 중심`,`가치관·세계관 교육`],[`감성 스토리형`,`상처 → 만남 → 은혜 → 변화 → 소망`,`간증·선교 보고·부흥회`]].map((e,t)=>(0,i.jsxs)(`article`,{children:[(0,i.jsx)(`span`,{children:t+1}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:e[0]}),(0,i.jsx)(`p`,{children:e[1]}),(0,i.jsx)(`small`,{children:e[2]})]})]},e[0]))})}export{h as default};