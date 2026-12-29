import { notFound } from "next/navigation";
import ContactFooter from "../../../components/contact-footer";

const studios = {
  illustration: {
    title: "삽화 프롬프트",
    src: "/mirrors/illustration/index.html",
  },
  meditation: {
    title: "말씀 묵상 카드",
    src: "/meditation/index.html",
  },
  infographic: {
    title: "인포그래픽",
    src: "/mirrors/infographic/index.html",
  },
  poster: {
    title: "포스터 프롬프트",
    src: "/poster/index.html",
  },
  slides: {
    title: "설교 슬라이드",
    src: "/mirrors/slides/studio.html",
  },
} as const;

type StudioKey = keyof typeof studios;

const menu: Array<{ key: StudioKey; label: string }> = [
  { key: "illustration", label: "삽화" },
  { key: "meditation", label: "묵상 카드" },
  { key: "infographic", label: "인포그래픽" },
  { key: "poster", label: "포스터" },
  { key: "slides", label: "설교 슬라이드" },
];

export default async function StudioPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool } = await params;
  if (!(tool in studios)) notFound();

  const key = tool as StudioKey;
  const studio = studios[key];

  return (
    <main className="studio-page">
      <header className="studio-header">
        <a className="studio-brand" href="/" aria-label="목회 콘텐츠 스튜디오 첫 화면으로 이동">
          <img src="/code-word-lab-mark.png" alt="" />
          <span>
            <strong>CODE <em>&amp;</em> WORD LAB</strong>
            <small>목회 콘텐츠 스튜디오</small>
          </span>
        </a>

        <nav className="studio-menu" aria-label="콘텐츠 제작 도구">
          {menu.map((item) => (
            <a
              href={`/studio/${item.key}`}
              className={item.key === key ? "active" : undefined}
              aria-current={item.key === key ? "page" : undefined}
              key={item.key}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="studio-actions">
          <a className="studio-contact" href="mailto:gracewaybook@gmail.com">
            문의: <span>gracewaybook@gmail.com</span>
          </a>
          <a className="studio-home" href="/">통합 화면</a>
        </div>
      </header>

      <div className="studio-frame-wrap">
        <iframe
          className="studio-frame"
          src={studio.src}
          title={studio.title}
          allow="clipboard-read; clipboard-write"
        />
      </div>
      <ContactFooter />
    </main>
  );
}
