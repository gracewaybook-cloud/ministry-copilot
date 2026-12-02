export const illustrationStyles = [9, 12, 15, 16, 17] as const;
export const defaultIllustrationRatio = 40;
export const supportsIllustrationRatio = (style: number) =>
  (illustrationStyles as readonly number[]).includes(style);

export function normalizeIllustrationRatio(value: number | string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(60, Math.max(20, Math.round(parsed))) : defaultIllustrationRatio;
}

export function posterDimensions(format: string) {
  const width = 1000;
  const height = format.includes("16:9") ? width * 9 / 16
    : format.includes("9:16") ? width * 16 / 9
    : format.includes("1:1") ? width
    : format.includes("4:5") ? width * 5 / 4
    : format.includes("2:3") ? width * 3 / 2
    : format.includes("가로형") ? width / Math.SQRT2
    : width * Math.SQRT2;
  return { width, height };
}

export function illustrationLayout(style: number, value: number | string, format: string) {
  const { width, height } = posterDimensions(format);
  const ratio = normalizeIllustrationRatio(value);
  // Scale both dimensions by the square root so the scene's AREA matches the
  // requested poster percentage without stretching its characters.
  const scale = Math.sqrt(ratio / 60);
  const baseWidth = width * .9;
  const baseHeight = height * 2 / 3;
  const artWidth = baseWidth * scale;
  const artHeight = baseHeight * scale;
  const x = style === 16 ? width * .05
    : [12, 15].includes(style) ? width * .95 - artWidth
    : (width - artWidth) / 2;
  const y = height * .85 - artHeight;
  return {
    ratio, width, height, scale, baseWidth, baseHeight,
    art: { x, y, width: artWidth, height: artHeight },
    heading: { x: width * .05, y: height * .05, width: width * .9, height: height * .09 },
    info: { x: width * .05, y: height * .89, width: width * .9, height: height * .06 },
    gap: height * .04,
  };
}

export function illustrationRatioPrompt(style: number, value: number | string) {
  if (!supportsIllustrationRatio(style)) return "";
  const ratio = normalizeIllustrationRatio(value);
  return `\n[삽화 면적 비율과 전체 여백 — 반드시 적용]
- 삽화 크기: 포스터 전체 화면 면적의 ${ratio}%를 삽화 영역에 배분한다. 이 값은 기존 그림의 축소율이나 가로·세로 길이 비율이 아니라 전체 화면에서 삽화가 차지하는 비율이다.
- 인물·자연·소품으로 이루어진 삽화 묶음 전체의 영역을 기준으로 하고, 나머지 ${100 - ratio}%에는 제목·행사 정보·여백을 배치한다. 배경색과 정보 패널은 삽화 면적에 포함하지 않는다.
- 인체 비율과 스타일의 배치 방향은 유지한다. 기존 구도의 고정 비율보다 이 선택값을 우선한다. 제목·안내·본문 글자 크기는 삽화와 함께 조절하지 않는다.
- 삽화가 작아질수록 줄어든 영역은 빈 공간으로 남긴다. 추가 인물·소품·장식으로 채우거나 제목·정보판을 자동으로 확대하지 않는다.
- 바깥쪽에는 짧은 변의 최소 5% 안전 여백, 제목·정보판·삽화 사이에는 짧은 변의 최소 4% 간격을 확보한다. 글자와 삽화를 겹치거나 잘라내지 않는다.
- 큰 비율에서는 정보 영역을 재배치하여 가독성을 유지한다. 제목과 행사 정보가 먼저 읽히도록 한다.`;
}
