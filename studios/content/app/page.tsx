import ContactFooter from "../components/contact-footer";

const tools = [
  {
    number: "01",
    label: "ILLUSTRATION",
    title: "삽화 프롬프트 스튜디오",
    description:
      "설교와 성경 교육의 장면을 분석하여, 메시지가 선명하게 전달되는 맞춤 삽화 프롬프트를 만듭니다.",
    action: "삽화 프롬프트 만들기",
    href: "/studio/illustration",
    className: "card-illustration",
    preview: (
      <div className="illustration-preview" aria-hidden="true">
        <div className="illustration-sun" />
        <div className="illustration-mountain mountain-one" />
        <div className="illustration-mountain mountain-two" />
        <div className="illustration-path" />
        <div className="illustration-person"><i /><b /></div>
      </div>
    ),
  },
  {
    number: "02",
    label: "MEDITATION CARD",
    title: "말씀 묵상 카드",
    description:
      "설교문과 성경 본문을 바탕으로, 스마트폰에서 선명하게 읽히는 삽화형 묵상 카드를 설계합니다.",
    action: "묵상 카드 만들기",
    href: "/studio/meditation",
    className: "card-meditation",
    preview: (
      <div className="mini-card" aria-hidden="true">
        <div className="mini-sun" />
        <div className="mini-cloud mini-cloud-one" />
        <div className="mini-cloud mini-cloud-two" />
        <div className="mini-hill mini-hill-back" />
        <div className="mini-hill mini-hill-front" />
        <div className="mini-card-copy">
          <span>오늘의 말씀</span>
          <strong>말씀으로<br />하루를 열다</strong>
          <i />
        </div>
      </div>
    ),
  },
  {
    number: "03",
    label: "INFOGRAPHIC",
    title: "인포그래픽 프롬프트",
    description:
      "복잡한 설교와 교육 내용을 한눈에 이해할 수 있도록 정보 구조와 시각화 프롬프트를 완성합니다.",
    action: "인포그래픽 설계하기",
    href: "/studio/infographic",
    className: "card-infographic",
    preview: (
      <div className="info-preview" aria-hidden="true">
        <div className="info-heading"><i /><i /></div>
        <div className="info-center">복음</div>
        <div className="orbit orbit-one"><span>말씀</span></div>
        <div className="orbit orbit-two"><span>적용</span></div>
        <div className="orbit orbit-three"><span>삶</span></div>
        <div className="info-footer"><i /><i /><i /></div>
      </div>
    ),
  },
  {
    number: "05",
    label: "PRESENTATION",
    title: "설교 슬라이드 프롬프트",
    description:
      "본문의 흐름과 핵심 메시지를 보존하면서, 발표 현장에 어울리는 슬라이드 제작 프롬프트를 만듭니다.",
    action: "슬라이드 구성하기",
    href: "/studio/slides",
    className: "card-slide",
    preview: (
      <div className="slide-preview" aria-hidden="true">
        <div className="slide-window">
          <div className="slide-copy">
            <span>MESSAGE</span>
            <strong>함께 지어져<br />가는 교회</strong>
            <i />
          </div>
          <div className="slide-arch"><b /></div>
        </div>
        <div className="slide-dots"><i /><i /><i /></div>
      </div>
    ),
  },
  {
    number: "04",
    label: "POSTER DESIGN",
    title: "포스터 프롬프트 스튜디오",
    description:
      "교회 행사 정보와 원하는 분위기를 바탕으로, 바로 활용할 수 있는 포스터 제작 프롬프트를 완성합니다.",
    action: "포스터 설계하기",
    href: "/studio/poster",
    className: "card-poster",
    preview: (
      <div className="poster-preview" aria-hidden="true">
        <div className="poster-sky" />
        <div className="poster-glow" />
        <div className="poster-copy">
          <span>2026</span>
          <strong>다시,<br />복음 앞에</strong>
          <i />
        </div>
      </div>
    ),
  },
];

export default function Home() {
  const orderedTools = [tools[0], tools[1], tools[2], tools[4], tools[3]];

  return (
    <main>
      <div className="first-screen">
      <nav className="topbar" aria-label="주요 메뉴">
        <a className="brand" href="/" aria-label="목회 콘텐츠 스튜디오 홈">
          <img className="lab-mark" src="/code-word-lab-mark.png" alt="" />
          <span className="brand-copy">
            <strong>CODE <em>&amp;</em> WORD LAB</strong>
            <small>코드앤워드 연구소</small>
          </span>
        </a>
        <a className="contact-link" href="mailto:gracewaybook@gmail.com">문의: <span>gracewaybook@gmail.com</span></a>
      </nav>

      <div className="content-shell" id="top">
      <header className="hero">
        <div className="eyebrow"><span /> MINISTRY CREATIVE TOOLS</div>
        <h1>
          <span>말씀을 더 선명하게,</span>
          <em>메시지를 더 아름답게.</em>
        </h1>
        <p>
          설교와 성경 교육을 위한 다섯 가지 창작 도구입니다.<br className="desktop-break" /> 원하는 도구를 선택하면 바로 제작을 시작할 수 있습니다.
        </p>
      </header>

      <section className="tools-section" id="tools" aria-labelledby="tools-title">
        <h2 className="sr-only" id="tools-title">다섯 가지 제작 도구</h2>

        <div className="tool-grid">
          {orderedTools.map((tool) => (
            <a
              className={`tool-card ${tool.className}`}
              href={tool.href}
              key={tool.number}
              aria-label={`${tool.title} 열기`}
            >
              <div className="tool-visual">
                <span className="tool-number">{tool.number}</span>
                {tool.preview}
              </div>
              <div className="tool-content">
                <span className="tool-label">{tool.label}</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <span className="tool-action"><span>{tool.action}</span> <b aria-hidden="true">↗</b></span>
              </div>
            </a>
          ))}
        </div>
      </section>
      </div>
      <ContactFooter />
      </div>
    </main>
  );
}
