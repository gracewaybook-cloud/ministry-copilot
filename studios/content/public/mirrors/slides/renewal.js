import { buildRenewalStyleLock } from "./renewal-style-guides.js?v=20261229-7";
"use strict";
const $=id=>document.getElementById(id);
const effects=["페이드 인·아웃","슬라이드 이동","텍스트 순차 등장","핵심 단어 강조","이미지 확대·축소","모핑 전환","패럴랙스 효과","타이포그래피 모션","인포그래픽 애니메이션","지도 이동 및 경로 표시","배경 파티클 효과","빛과 조명 효과"];
const initial=[0,2,3,4,5];
effects.forEach((name,i)=>{const l=document.createElement("label"),c=document.createElement("input");c.type="checkbox";c.value=name;c.checked=initial.includes(i);l.append(c,document.createTextNode(name));$("effects").append(l)});
const previews={"AI 자동 추천":"slide-maker-blue-hour-hero.png","기존 디자인 정체성 유지":"reference-aqua-minimal.png","프리미엄 미니멀":"reference-mono-editorial.png","시네마틱":"renewal-cinematic-reference.webp","모던 에디토리얼":"mono-line-editorial-reference.png","디지털 모던":"real-photo-glass-reference.png","감성 수채화":"renewal-watercolor-reference.webp","성경 고전 아트":"black-ink-reference.png","유스 & 트렌디":"color-learning-photo-reference.png","3D 캐릭터 일러스트":"illustration-previews/modern-korean-3d.png","인포그래픽":"reference-gray-infographic.png","한지 & 아트 콜라주":"renewal-hanji-collage-reference.webp"};
function styleChanged(){const value=$("style").value;$("custom-style").classList.toggle("hidden",!["참고 디자인 이미지 기반","사용자 직접 입력"].includes(value));const p=previews[value];$("style-preview").classList.toggle("hidden",!p);$("style-preview").classList.toggle("portrait-reference",["시네마틱","한지 & 아트 콜라주","감성 수채화"].includes(value));if(p)$("style-preview").src=p;$("style-preview").alt=value+" 참고 이미지";const link=$("preview-link");const actual=p&&!["AI 자동 추천","기존 디자인 정체성 유지"].includes(value);link.classList.toggle("hidden",!actual);if(actual)link.href=p;}
$("style").addEventListener("change",styleChanged);styleChanged();
function motionChanged(){const none=$("motion").value==="없음";$("effects").querySelectorAll("input").forEach(x=>x.disabled=none);$("play").disabled=none;}
$("motion").addEventListener("change",motionChanged);
const fontCards=Array.from(document.querySelectorAll(".font-card"));
function updateFontSelection(){
 const value=$("font").value.trim().toLocaleLowerCase();
 fontCards.forEach(card=>{
  const selected=card.querySelector(".font-card-meta b").textContent.trim().toLocaleLowerCase()===value;
  card.classList.toggle("selected",selected);
  const btn=card.querySelector(".font-select");
  btn.setAttribute("aria-pressed",String(selected));
  btn.textContent=selected?"선택됨":"선택";
 });
}
fontCards.forEach(card=>card.querySelector(".font-select").addEventListener("click",()=>{
 $("font").value=card.querySelector(".font-card-meta b").textContent.trim();
 $("font").dispatchEvent(new Event("input",{bubbles:true}));
}));
$("font").addEventListener("input",updateFontSelection);
$("font-reset").addEventListener("click",()=>{
 $("font").value="";
 $("font").dispatchEvent(new Event("input",{bubbles:true}));
});
const yes=(id,a,b)=>$(id).checked?a:b;
const get=id=>$(id).value;
function makePrompt(){
 const level=document.querySelector('input[name="level"]:checked').value;
 const format=get("format"), motion=get("motion");
 const selected=motion==="없음"?"없음":Array.from($("effects").querySelectorAll("input:checked"),x=>x.value).join(", ")||"선택 효과 없음 — 과도한 모션 금지";
 const formatName={pptx:"편집 가능한 PowerPoint (.pptx)",html:"오프라인 실행 가능한 HTML 프레젠테이션 (.html)",both:"PowerPoint (.pptx) 및 HTML 프레젠테이션 (.html)"}[format];
 return `당신은 목회·설교·교육 자료 전문 프레젠테이션 디자이너이자 모션그래픽 제작자입니다.
사용자가 AI 채팅창에 첨부한 기존 PPTX(.pptx)를 실제로 분석하고 아래 설정에 맞게 현대적인 슬라이드로 리뉴얼하여 최종 파일을 제작하십시오.

[작업 시작 전 필수 확인]
- 작업 대상인 원본이 반드시 .pptx 형식인지, 현재 채팅창에 실제로 첨부되어 있으며 정상적으로 열 수 있는지 가장 먼저 확인하십시오. 최종 결과물이 HTML이어도 원본은 PPTX여야 합니다.
- 원본이 첨부되지 않았거나 .ppt 등 다른 형식으로 제공되었다면 “리뉴얼할 원본 PPTX(.pptx) 파일을 이 채팅창에 첨부해 주세요. 기존 .ppt 파일은 PowerPoint에서 파일 → 다른 이름으로 저장 → PowerPoint 프레젠테이션 (*.pptx)을 선택해 저장한 뒤 첨부해 주세요. 파일을 확인한 후 작업을 시작하겠습니다.”라고 안내하고 기다리십시오. 확장자만 바꾸지 않도록 안내하십시오.
- 첨부 파일이 열리지 않거나 참고 이미지·텍스트만 제공된 경우에도 정상적으로 읽을 수 있는 원본 PPTX 파일을 요청하고 기다리십시오. 프롬프트 설정만으로 분석, 시안, 파일 제작을 시작하거나 원본 내용을 추측하지 마십시오.
- 실제 PPTX를 제공받고 열어 확인한 후에만 아래 작업을 시작하십시오.

[사용자 설정]
- 원본: AI 채팅창에 첨부된 실제 PPTX(.pptx) 파일 (필수)
- 자료 용도: ${get("purpose")}
- 청중: ${get("audience")}
- 리뉴얼 수준: ${level}
- 디자인 스타일: ${get("style")}${["사용자 직접 입력","참고 디자인 이미지 기반"].includes(get("style"))?" / "+(get("style-detail").trim()||"첨부 참고 이미지를 분석하거나 사용자에게 세부 방향 확인"):""}
- 화면 비율: ${get("ratio")}
- 사용할 폰트: ${get("font").trim()||"AI 추천 — 원본과 디자인에 맞는 가독성 높은 서체"}
- 텍스트: ${yes("preserve","기존 원문 그대로 보존","신학적 의미와 핵심 메시지를 유지하며 축약 허용")}
- 슬라이드 구성: ${yes("split","가독성에 필요한 분할·통합 허용","기존 슬라이드 수와 순서 유지")}
- 발표자 노트: ${yes("notes","원본 노트 보존","선택적으로 유지")}
- 이미지: ${yes("images","적절한 원본 이미지 유지, 품질 저하 시 대안 제시 (그림 중심 슬라이드의 핵심 그림은 필수 보존)","비핵심 시각 자료에 한해 새로운 자료 활용 가능 (그림 중심 슬라이드의 핵심 그림은 필수 보존)")}
- 모션 강도: ${motion}
- 선택 효과: ${selected}
- 재생 방식: ${motion==="없음"?"애니메이션 없이 수동 이동":get("play")}
- 출력: ${formatName}
- 제작 방식: ${get("mode")}
- 추가 요청: ${get("extra").trim()||"없음"}

[원본 보존 및 분석]
1. 원본의 제목, 본문, 핵심 대지, 성경 구절과 장절, 인용, 이미지, 기존 슬라이드 순서, 발표자 노트, 화면 비율을 확인한다. 원본에서 확인할 수 없는 내용은 추측하지 않는다.
2. 성경 본문과 장절, 인용문 및 출처, 설교자의 신학적 의도와 핵심 메시지를 임의로 바꾸거나 삭제하지 않는다.
3. 리뉴얼 수준이 디자인 리뉴얼이면 기존 본문과 슬라이드 순서를 그대로 보존한다. 디자인 및 레이아웃 개선은 정보 위계와 배치를 개선한다. 콘텐츠 시각화는 기존 내용을 도표·지도·일러스트로 명확하게 보여 준다. 전면 리마스터는 설교자의 의도와 메시지를 유지하며 구조를 재설계한다. 원문 유지와 분할 제한 등 보존 설정을 우선한다.
4. 원본을 복제하여 수정하고 원본 파일을 덮어쓰지 않는다.

[그림 중심 슬라이드 — 원본 그림 배치·크기 고정 (최우선 필수 규칙)]
- 모든 원본 슬라이드를 먼저 그림 중심(사진·삽화·지도·도해·복수 그림의 배열·전체 화면 그림이 핵심 메시지를 전달)과 텍스트 중심으로 구분한다. 그림 중심 여부는 그림 면적뿐 아니라 전달 역할로 판정한다. 애매하면 원본 보존을 우선한다.
- 그림 중심 슬라이드는 원본 그림 파일 자체와 그림 개체 각각의 위치(x,y), 너비(w), 높이(h), 종횡비, 자르기 범위, 회전·반전, 투명도, 그림 간 간격·겹침 순서, 정렬 및 전체 여백을 그대로 고정한다. 이미지 크기 변경·재배치·재크롭·늘이기·교체·재생성·색상 보정·필터·마스크·이미지 위에 요소 추가로 그림을 가리는 행위를 금지한다. 여러 그림은 각각 독립적으로 보존한다.
- 그림 중심 슬라이드는 분할·통합하지 않는다. 그림과 화면의 관계가 달라지는 비율 변경도 금지한다. 출력 비율이 원본과 다르면 원본 슬라이드 전체를 종횡비 유지로 균일하게 맞추고 남는 영역을 배경으로 채운다(그림만 따로 확대·축소·이동·자르기 금지). PPTX와 HTML 모두 동일하다.
- 수정 가능 범위는 그림 바깥의 배경, 제목·본문·캡션의 서체/색상/가독성, 장식선, 여백에 있는 비핵심 디자인 요소에 한정한다. 그림의 위치나 크기를 바꾸어 새 디자인 템플릿에 끼워 맞추지 않는다. 그림 중심 슬라이드에서 새로운 삽화 생성은 하지 않는다.
- 선택한 디자인 스타일의 레이아웃, 삽화 고정 프롬프트, 전면 리마스터, 원본 이미지 보존 체크 해제, 분할·통합 허용, 화면 비율 선택보다 이 규칙이 항상 우선한다. 시네마틱 등 전체 배경 사진을 요구하는 스타일이어도 원본 그림의 구도는 유지한다.
- 모션을 선택해도 원본 그림의 확대·축소, 이동, 회전, 패럴랙스, 모핑, 자르기 변화 등 그림의 크기·배치를 바꾸는 효과는 금지한다. 필요한 경우 그림을 움직이지 않는 슬라이드 전환 또는 그림 영역 밖의 텍스트·디자인 요소에만 적용한다. 모션 없음 설정은 그대로 준수한다.

[디자인 및 모션 설계]
5. 표지, 성경 본문, 핵심 대지, 인용, 이미지 중심 장면, 적용·결론에 일관된 디자인 시스템을 적용한다. 색상, 타이포그래피, 여백, 정렬, 시각적 위계와 배경을 통일한다. 단, 그림 중심 슬라이드에서는 위 최우선 필수 규칙을 적용하고 아래 스타일 지침은 그림 바깥 디자인 요소에만 적용한다.
${buildRenewalStyleLock(get("style"))}
${get("font").trim()?"- 지정 서체("+get("font").trim()+")를 제목·본문에 우선 적용한다. 첨부한 폰트 파일과 필요한 굵기를 확인하고, 서체를 사용할 수 없으면 사용자에게 파일 제공을 요청하거나 대체 서체를 승인받는다. PPTX의 텍스트는 편집 가능하게 유지하며 HTML의 글꼴은 이용 조건이 허용하는 경우에만 로컬 또는 내장 리소스로 포함한다. 임의로 다른 서체를 사용하는 경우에는 반드시 보고한다.":"- 원본과 디자인에 어울리는 가독성 높은 한글 서체를 선정하고 제목·본문의 글자 굵기와 크기를 일관되게 관리한다."}
6. 예배당 뒤쪽에서도 읽을 수 있는 글자 크기, 충분한 대비와 안전 여백을 확보한다. 본문을 지나치게 작게 배치하지 말고 선택된 범위 안에서 분할한다. 성경 시대 및 지리 삽화는 역사적·지리적으로 적절한 시각 자료를 사용한다.
7. 선택한 모션 강도와 효과를 메시지 전달을 돕는 방향으로만 적용한다. 모션 없음이면 전환·개체 애니메이션을 넣지 않는다. 효과 지원 여부를 확인하고 구현할 수 없는 효과는 구현했다고 주장하지 말고 대체 방법과 변경 사항을 보고한다. 움직임이 청중의 시선을 방해하거나 성경 본문을 가리지 않게 한다.
${format!=="html"?`
[PowerPoint 제작 지침]
- 실제 편집 가능한 PPTX를 제작한다. 가능한 한 제목, 본문, 도형, 표, 차트는 편집 가능한 개체로 유지한다.
- 사용 가능한 PowerPoint 전환과 개체 애니메이션을 적용한다. 클릭 순서와 표시 시간을 설정하고 모핑 등 지원할 수 없는 효과는 대체한다. 폰트 대체 및 이미지 포함 여부를 확인한다.
- 발표자 노트 보존 설정을 준수한다. PowerPoint에서 열리는지 검증한다.`:""}
${format!=="pptx"?`
[HTML 제작 지침]
- 실제 브라우저에서 열리는 HTML 프레젠테이션을 제작한다. CSS/JavaScript로 지원되는 모션을 구현하고 키보드 방향키·스페이스바 및 프레젠터 버튼, 클릭 단계 진행, 슬라이드 바로 이동, 전체 화면, 현재 위치 표시, 모션 다시 재생 기능을 제공한다.
- 외부 CDN 및 인터넷 연결에 의존하지 않도록 이미지·글꼴·스크립트는 내장하거나 로컬 리소스로 함께 제공한다. 필요한 리소스가 별도 파일이면 함께 묶어 제공한다. 화면 비율과 크기에 맞춰 글자 잘림을 방지하고 동작을 검증한다.`:""}

[제작 단계]
8. 먼저 원본 진단 및 슬라이드별 개선 계획을 작성한다.
9. ${get("mode")==="전문가 제작 모드"?"표지·본문·성경 구절 대표 시안을 제시하고 사용자의 승인을 받은 후 전체 제작을 진행한다.":"적절한 대표 레이아웃을 정하고 별도 승인 없이 전체 제작을 진행한다."}
10. 선택한 결과물 형식으로 전체 파일을 제작한다.
11. 원본과 비교하여 텍스트 누락, 잘못된 성경 구절, 글자 겹침, 화면 잘림, 미작동 애니메이션, 깨진 이미지, 순서 오류를 검수하고 수정한다. 그림 중심 슬라이드는 원본 그림별 좌표·크기·비율·자르기·회전·순서를 직접 대조하고, 그림 배치 및 크기가 달라졌다면 원본과 동일하게 복원한다(출력 비율 차이로 인한 전체 캔버스 비례 맞춤만 예외).
12. 최종 파일, 주요 변경 사항, 원본 보존 확인 결과, 구현하지 못한 효과나 검증하지 못한 항목을 함께 제공한다. 단순한 제작 제안에 그치지 말고 요청된 파일을 직접 제작한다.`;
}
$("settings").addEventListener("submit",e=>{e.preventDefault();$("result").value=makePrompt();$("copy").disabled=false;$("download").disabled=false;$("dirty").textContent="프롬프트 생성 완료";$("status").textContent="";if(matchMedia("(max-width:800px)").matches)$("result").scrollIntoView({behavior:"smooth",block:"start"});});
$("settings").addEventListener("input",()=>{if($("result").value)$("dirty").textContent="설정이 변경되었습니다. 프롬프트를 다시 생성하세요.";});
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText($("result").value);$("status").textContent="프롬프트를 복사했습니다."}catch{const el=$("result");el.focus();el.select();$("status").textContent=document.execCommand("copy")?"프롬프트를 복사했습니다.":"텍스트가 선택되었습니다. Ctrl+C 또는 복사 메뉴를 사용하세요."}};
$("download").onclick=()=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([$("result").value],{type:"text/plain;charset=utf-8"}));a.href=u;a.download="슬라이드_리뉴얼_프롬프트.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$("status").textContent="TXT 저장을 요청했습니다."};
