import { illustrationLayout } from "./illustration-layout";

type PreviewData = {
  title: string; event: string; date: string; place: string; host: string;
  ratio: string;
};

function Person({ x, y, scale, color, mono, variant }: {
  x: number; y: number; scale: number; color: string; mono: boolean; variant: number;
}) {
  const ink = mono ? "#000" : "#213b35";
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
    <path d="M-18 140 L-29 225 M19 140 L30 225" fill="none" strokeWidth="13" />
    <path d="M-32 68 Q-2 55 33 70 L42 156 Q8 166-42 151Z" fill={mono ? (variant % 2 ? "#000" : "#fff") : color} />
    <path d="M-30 78 L-55 121 L-16 138 M31 79 L53 126 L18 139" fill="none" strokeWidth="11" />
    <path d="M-7 40 L-9 64 L10 67 L12 39" fill={mono ? "#fff" : "#f4dcc3"} />
    <path d={variant % 2 ? "M-26-22 Q-35-62 4-58 Q35-55 30-16 L24 34 Q8 62-17 39Z" : "M-23-25 Q-18-61 11-52 Q35-40 26-10 L34 18 Q19 59-7 46 L-27 16Z"} fill={mono ? "#fff" : "#f4dcc3"} />
    <path d="M-28-19 Q-40-69 2-67 Q45-66 32-26 L12-45 L-18-30Z" fill={ink} />
    <path d="M-17-4 L-10-6 M11-5 L19-7 M2-5 L8 13 L1 15 M-2 31 L9 29" fill="none" />
    <path d="M-25 121 L25 126 L23 158 L-28 151Z" fill={mono ? "#fff" : "#fffcf2"} />
    <path d="M-3 126 L-6 152" fill="none" />
  </g>;
}

function Illustration({ style, width, height }: { style: number; width: number; height: number }) {
  const mono = style === 12;
  const green = style === 16;
  const accent = mono ? "#000" : green ? "#5c9075" : "#7ebdcc";
  const ink = mono ? "#000" : "#244c47";
  const unit = Math.min(width / 900, height / 680);
  return <g>
    {green ? <>
      <path d={`M0 ${height} L0 ${height * .5} L${width * .32} ${height * .17} L${width * .61} ${height * .6} L${width * .82} ${height * .32} L${width} ${height * .63} L${width} ${height}Z`} fill="#b9d7c4" />
      <path d={`M0 ${height} Q${width * .45} ${height * .5} ${width} ${height}Z`} fill="#8cb18b" />
    </> : <>
      <ellipse cx={width * .32} cy={height * .54} rx={width * .32} ry={height * .46} fill={mono ? "#fff" : "#d8e6bd"} stroke={mono ? "#000" : "none"} strokeWidth="4" />
      <ellipse cx={width * .72} cy={height * .46} rx={width * .28} ry={height * .46} fill={mono ? "#000" : "#c4e4ee"} />
    </>}
    <path d={`M0 ${height} Q${width * .48} ${height * .85} ${width} ${height}`} stroke={ink} strokeWidth="4" fill="none" />
    <g transform={`translate(${width * .07} ${height * .75}) scale(${unit})`} stroke={ink} strokeWidth="4">
      <path d="M0 110 Q15 40 1-30" fill="none" />
      <path d="M5 35 Q-75 28-45-25 Q15-35 5 35 M5 7 Q76-46 67 4 Q47 48 5 7" fill={accent} />
    </g>
    <g transform={`translate(${width * .88} ${height * .78}) scale(${unit})`} stroke={ink} strokeWidth="4">
      <path d="M0 100 Q-5 40 15-32" fill="none" />
      <path d="M7 18 Q-50-27-52 6 Q-48 45 7 18 M9-8 Q80-67 62-13 Q42 22 9-8" fill={accent} />
    </g>
    {(green ? [.45] : [.3, .52, .73]).map((position, i) =>
      <Person key={i} x={width * position} y={height - unit * (255 + (i % 2) * 30)} scale={unit * (1.1 - (i % 2) * .1)} color={["#b3c878", "#78acb7", "#d5a580"][i]} mono={mono} variant={i} />
    )}
    {style === 15 && <rect x={width * .43} y={height * .72} width={width * .3} height={height * .2} rx={12 * unit} fill="#fff" stroke={ink} strokeWidth="4" />}
  </g>;
}

export default function PosterPreview({ style, ratio, data }: { style: number; ratio: number | string; data: PreviewData }) {
  const layout = illustrationLayout(style, ratio, data.ratio);
  const { width, height, art, heading, info } = layout;
  const titleSize = Math.min(48, heading.height * .52);
  const infoSize = Math.min(26, info.height * .4);
  const accent = style === 16 ? "#1b665b" : style === 12 ? "#000" : "#235879";
  return <figure className="ratio-preview wide">
    <figcaption><strong>삽화 비율 미리보기</strong><span aria-live="polite">삽화 {layout.ratio}%</span></figcaption>
    <svg className="ratio-poster" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${style}번 스타일, 전체 포스터 면적의 ${layout.ratio}% 삽화 미리보기`} data-art-area={layout.ratio}>
      <rect width={width} height={height} fill={style === 16 ? "#eff7ef" : "#fffcf7"} />
      <foreignObject {...heading}>
        <div style={{ color: accent, fontFamily: "sans-serif", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ fontSize: titleSize, fontWeight: 900, lineHeight: 1.1, whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }} title={data.title}>{data.title || "함께, 새로운 시작"}</div>
          <div style={{ fontSize: titleSize * .55, lineHeight: 1.5, whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>{data.event || "우리의 이야기를 함께 만들어요"}</div>
        </div>
      </foreignObject>
      <svg x={art.x} y={art.y} width={art.width} height={art.height} viewBox={`0 0 ${layout.baseWidth} ${layout.baseHeight}`} data-illustration="true" aria-hidden="true">
        <Illustration style={style} width={layout.baseWidth} height={layout.baseHeight} />
      </svg>
      <rect {...info} rx={style === 15 ? 7 : 0} fill="#fff" stroke={accent} strokeWidth={style === 15 ? 4 : 1} />
      <foreignObject x={info.x + 12} y={info.y} width={info.width - 24} height={info.height}>
        <div style={{ color: "#213b35", fontFamily: "sans-serif", fontSize: infoSize, lineHeight: 1.2, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{data.date || "날짜와 시간"} · {data.place || "행사 장소"}</div>
          <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: 700 }}>{data.host || "주최·주관"}</div>
        </div>
      </foreignObject>
    </svg>
    <p>제목과 정보는 그대로, 삽화가 작아질수록 여백이 늘어납니다.</p>
    <small>삽화 영역의 면적을 보여주는 배치 예시입니다. 최종 이미지는 생성 도구에서 제작됩니다.</small>
  </figure>;
}
