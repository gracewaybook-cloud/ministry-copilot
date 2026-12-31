const el=id=>document.getElementById(id),key='cw.weekly.v1',save=el('save'),make=el('make');
let pref={};try{pref=JSON.parse(localStorage.getItem(key))||{}}catch{}
for(const d of document.querySelectorAll('dialog:not(#install-guide)')){
 const b=document.createElement('button');b.className='close';b.textContent='×';b.setAttribute('aria-label','닫기');b.onclick=()=>d.close();d.append(b)
}
el('prefs').onclick=()=>{save.reset();for(const i of save.querySelectorAll('input:not([type=checkbox]), textarea'))i.value=pref[i.name]||'';save.elements.pause.checked=pref.pause==='yes';el('profile').showModal()}
save.onsubmit=e=>{e.preventDefault();pref=Object.fromEntries(new FormData(save));try{localStorage.setItem(key,JSON.stringify(pref))}catch{alert('저장이 차단되어 현재 페이지에서만 적용됩니다.')}if(el('weekly').open)make.elements.audience.value=pref.audience||'';el('profile').close()}
el('clear').onclick=()=>{try{localStorage.removeItem(key)}catch{alert('저장소에 접근할 수 없습니다.');return}pref={};save.reset();if(el('weekly').open)make.elements.audience.value=pref.audience||'';el('profile').close()}
window.addEventListener('storage',e=>{if(e.key===key||!e.key){try{pref=JSON.parse(localStorage.getItem(key))||{}}catch{pref={}}}})
const sites=['설교 준비 프롬프트','목회 콘텐츠 스튜디오','목회 에이전트 스튜디오','성경 퀴즈 레이스']
const bases=sites.map((_,i)=>document.querySelectorAll('.portal')[i].href)
const tasks=[
[0,'본문 연구','본문연구|본문을연구|원어|주해|주석|본문분석|성경연구|번역비교|시대배경|본문해석','#prepare','설교준비 프롬프트 › 본문 연구','원어 핵심 단어 연구, 본문 담화·논리 구조 분석, 성경 번역 비교 해설 중 필요한 항목을 선택하세요.'],
[0,'설교 개요','개요|대지|아웃라인|설교방향|설교구성','#prepare','설교준비 프롬프트 › 설교 방향','09 서론·결론을 포함한 3대지 강해설교 아웃라인을 선택하세요. 대상에 맞춘 방향부터 잡으려면 10 청중 분석 기반 방향 설정을 선택하세요.'],
[0,'예화 찾기','예화|일화','#illustrations','예화찾기 프롬프트','자료 찾기, 구성하기, 검증하기 순으로 진행하세요. 이미 예화가 있다면 검증하기에서 사실과 적합성을 점검하세요.'],
[0,'설교문 작성','설교문작성|설교원고작성|설교초안|설교작성|설교준비|설교를준비|설교를쓰|설교를작성|설교문을만들|설교를하|설교하고|설교문을쓰|설교문을작성','#write','설교문 작성 프롬프트 › 설교 정보 입력','설교 본문 또는 주제와 핵심 메시지를 입력한 뒤 설교 대상, 설교 형식, 설교 시간 등을 선택하세요.'],
[0,'설교 요약','요약|주보|중심문장','#prepare','설교준비 프롬프트 › 신학·문장 점검','21 중심문장과 요약 추출을 선택하세요. 슬라이드용 요약은 자료 확장 메뉴의 22번을 이용하세요.'],
[0,'설교 분석·평가','평가|설교분석|설교문분석|점검|첨삭|교정','#prepare','설교준비 프롬프트 › 설교문 분석 또는 설교문 평가','원고 전체를 살피려면 23 설교문 종합 분석, 강해설교를 평가하려면 24 강해설교 평가를 선택하세요.'],
[0,'시리즈 설교 기획','시리즈|연속설교|권별강해|설교기획','#prepare','설교준비 프롬프트 › 설교 기획','25 설교 시리즈·성경 권별 강해 기획을 선택하세요.'],
[0,'소그룹 나눔지','소그룹|나눔지|나눔질문|셀모임|구역|목장|사랑방|gbs|리더가이드|교사모임|셀나눔|나눔교재','#discipleship','양육·제자훈련 교재 제작 › 01 주일설교 소그룹교재','모임 유형과 대상을 선택하고 40분·60분·90분 중 운영 시간을 정하세요. 설교를 중심으로 나누려면 설교나눔형을 선택하세요.'],
[0,'양육·제자훈련','양육|제자훈련|새가족|성경공부|교사교육|공과','#discipleship','양육·제자훈련 교재 제작 › 02 양육·제자훈련 교재','훈련 과정과 교재를 구성할 때 선택하세요. 주일 설교 한 편으로 모일 때는 01 주일설교 소그룹교재가 적합합니다.'],
[1,'새 슬라이드 제작','ppt|슬라이드|파워포인트|발표자료','studio/slides','설교 슬라이드 › 슬라이드 제작기','새 슬라이드 제작하기를 선택하고 설교 원고나 강의 자료를 준비하세요.'],
[1,'기존 PPT 리뉴얼','리뉴얼|리디자인|기존ppt|기존슬라이드|ppt수정|ppt를수정|ppt를새롭게','studio/slides','설교 슬라이드 › 슬라이드 리뉴얼 스튜디오','기존 슬라이드 리뉴얼하기를 선택하세요. 기존 파일은 PPTX 형식으로 준비해 AI 채팅창에 첨부하세요.'],
[1,'삽화·사진','삽화|일러스트|그림|사진','studio/illustration','삽화 › 원하는 이미지 스타일을 고르세요','삽화형 또는 사진형을 선택하세요. 성경 장면은 삽화형에서 성경을 눌러 예시를 비교하세요.'],
[1,'말씀 묵상 카드','묵상|말씀카드|큐티|qt|카드뉴스|카카오톡|카톡','studio/meditation','묵상 카드 › 제작 유형과 말씀을 정하세요','사용 유형에서 주일예배, 매일묵상, 소그룹 나눔 등을 선택하고 성경본문을 입력하세요. 마지막에 제시할 내용으로 질문 또는 기도를 고를 수 있습니다.'],
[1,'인포그래픽','인포그래픽|도표|연대표|타임라인|시각화','studio/infographic','인포그래픽 › 인포그래픽 구조 가이드','10가지 레이아웃에서 시간 순서는 타임라인형, 차이점은 비교형을 살펴보세요. 설교 구조는 교회·설교용 7구조를 참고하세요.'],
[1,'행사 포스터','포스터|홍보|전단|초청장','studio/poster','포스터 › 맞춤 제작기','핵심 제목, 행사명, 날짜와 시간, 장소를 입력하세요. 스타일 자세히 보기에서 디자인을 비교할 수 있습니다.'],
[2,'성경지리','지리|지도|선교여행|이동경로|여정|성경지명','geography/','성경지리 › 어디로 떠날까요?','성경 지명 또는 여정에 장소나 이동 경로를 입력하세요. 설교·강의·소그룹 스터디 중 용도에 맞는 형식을 고르세요.'],
[2,'성경개관','개관|성경통독|성경전체|성경흐름','overview/','성경개관 › 어떤 성경을 살펴볼까요?','성경 이름에서 살펴볼 책을 고르고 필요한 경우 중심 본문을 지정하세요.'],
[2,'성경인물','인물|인물설교','character/','성경인물 › 누구의 이야기를 만날까요?','성경 인물 또는 성경본문을 입력하고 설교나 강의 등 나눌 방식을 선택하세요.'],
[2,'말씀기도','기도','prayer/','4단계 말씀기도 › 어떤 말씀으로 기도할까요?','성경 본문과 기도 주제를 입력하고 해당 부서를 선택하세요.'],
[2,'예배 영상·모션','모션|예배영상|영상|설교예고','motion/','예배 모션 › 제작 프롬프트 만들기','설교 한 편 또는 시리즈 설교·강의를 선택하고 예배 안내 포함 여부를 정하세요. 예배 전 안내와 설교 예고용입니다.'],
[3,'게임방 만들기','퀴즈|레크리에이션|게임진행|게임방|말씀놀이터|퍼즐','','말씀 놀이터 › 게임방 만들기','진행자는 게임방 만들기를 선택하세요. 진행 방법은 게임 방법 메뉴에서 확인할 수 있습니다.'],
[3,'게임 참가','참가|게임참여|방코드|게임입장','','말씀 놀이터 › 게임방 선택','참가자는 열려 있는 게임방을 누르거나 진행자에게 받은 방코드를 입력하세요.']
]
const clean=s=>s.toLowerCase().replace(/\s+/g,'')
function match(text){
 const q=clean(text).replace(/새벽기도(?=설교|회설교)/g,'새벽')
 const ids=tasks.flatMap((t,i)=>new RegExp(t[2]).test(q)?[i]:[])
 if(ids.includes(10)&&!/(새슬라이드|새ppt|신규)/.test(q))return ids.filter(i=>i!==9)
 if(!ids.length&&q.includes('설교')&&!q.includes('쇼츠'))return [3]
 return ids
}
function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n}
sites.forEach((name,k)=>{
 const group=document.createElement('fieldset');group.append(node('legend',name))
 tasks.forEach(([site,title],i)=>{
 if(site!==k)return
 const label=document.createElement('label'),box=document.createElement('input')
 box.type='checkbox';box.name='item';box.value=i;label.append(box,title);group.append(label)
 })
 el('choices').append(group)
})
function count(){const n=make.querySelectorAll(':checked').length;el('count').textContent=n?n+'개 선택':''}
make.onchange=count
el('resetTasks').onclick=()=>{make.elements.topic.value='';make.querySelectorAll(':checked').forEach(n=>n.checked=false);count()}
function inputStep(){make.hidden=false;el('result').hidden=true;el('weekly').scrollTop=0}
el('back').onclick=()=>{inputStep();make.elements.topic.focus()}
el('start').onclick=()=>{make.elements.audience.value=pref.audience||'';inputStep();el('weekly').showModal()}
make.onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(make), text=f.get('topic').trim(),aud=f.get('audience').trim()||text.match(/유년부|소년부|중등부|고등부|대학청년|청소년|청년부|장년부|어린이|전 세대/)?.[0]||''
 const inferred=match(text), ids=[...new Set([...f.getAll('item').map(Number),...inferred])].sort((a,b)=>a-b)
 const routes=el('routes');routes.replaceChildren()
 if(!ids.length){el('count').textContent=text?'맞는 도구를 찾지 못했습니다. 위 목록에서 가까운 사역을 선택하세요.':'사역을 적거나 목록에서 선택하세요.';return}
 el('summary').textContent=[text,aud&&'사역 대상 · '+aud,text&&!inferred.length?'직접 입력한 내용과 일치하는 도구가 없어 선택하신 항목만 안내합니다.':'','각 메뉴가 새 창에서 열립니다. 길잡이에 적은 내용은 전송되지 않습니다. 저장한 목회 정보는 각 제작기에서 불러옵니다.'].filter(Boolean).join('\n')
 for(const i of ids){
 const [k,title,,path,menu,hint]=tasks[i],card=node('article','')
 const link=node('a',k===3?'성경 퀴즈 레이스 열기':menu.split(' › ')[0]+' 열기');link.href=new URL(path,bases[k]).href;link.target='_blank';link.rel='noopener noreferrer'
 card.append(node('small',sites[k]),node('h4',title),node('strong',menu),node('p',hint))
 if(aud&&[3,7,18].includes(i)){
 const age=[[/유치|유년|소년|초등|어린이/,'어린이'],[/중등|고등|청소년|중학생|고등학생/,'청소년'],[/청년|대학/,'청년'],[/장년/,'장년'],[/노년/,'노년'],[/전\s*세대/,'전 세대']].find(v=>v[0].test(aud))?.[1]
 const option=i===18?['유년부','소년부','중등부','고등부','대학청년','장년'].find(a=>aud.includes(a))||(age==='청년'?'대학청년':''):age
 if(option)card.append(node('p','대상 추천 · '+option))
 }
 card.append(link);routes.append(card)
 }
 if(ids.some(i=>tasks[i][0]===2))routes.append(node('p','목회 에이전트 스튜디오에서 만든 지침은 ChatGPT Work 창에서 사용하세요.'))
 make.hidden=true;el('result').hidden=false;el('guideTitle').focus();el('weekly').scrollTop=0
}
