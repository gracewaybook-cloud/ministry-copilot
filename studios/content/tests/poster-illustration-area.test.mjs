import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const compiled = await build({ entryPoints: [new URL("../components/poster/illustration-layout.ts", import.meta.url).pathname], write: false, format: "esm" });
const { illustrationStyles, illustrationLayout, illustrationRatioPrompt, normalizeIllustrationRatio, supportsIllustrationRatio } = await import(`data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString("base64")}`);
const formats = ["A3 세로형", "세로형 2:3 (인쇄 포스터)", "A3 가로형", "정사각형 1:1 (SNS)", "세로형 4:5 (인스타그램)", "가로형 16:9 (스크린)", "스토리형 9:16"];
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("only illustration-based styles support illustration area, with default 40 and safe bounds", () => {
  for (let style = 1; style <= 19; style++) assert.equal(supportsIllustrationRatio(style), [9, 12, 15, 16].includes(style));
  assert.equal(normalizeIllustrationRatio(NaN), 40);
  assert.equal(normalizeIllustrationRatio(10), 20);
  assert.equal(normalizeIllustrationRatio(80), 60);
  assert.equal(normalizeIllustrationRatio("37"), 37);
});

test("every allowed percentage has the requested AREA, uniform scaling and clear text gaps in all formats", () => {
  for (const style of illustrationStyles) for (const format of formats) {
    let previous;
    for (let ratio = 20; ratio <= 60; ratio++) {
      const l = illustrationLayout(style, ratio, format);
      const { art, heading, info } = l;
      near(art.width * art.height / (l.width * l.height) * 100, ratio);
      near(art.width / l.baseWidth, art.height / l.baseHeight);
      assert.ok(art.x >= l.width * .05 - 1e-8);
      assert.ok(art.x + art.width <= l.width * .95 + 1e-8);
      assert.ok(art.y >= heading.y + heading.height + l.gap - 1e-8);
      near(art.y + art.height + l.gap, info.y);
      assert.ok(info.y + info.height <= l.height * .95 + 1e-8);
      if (previous) {
        assert.deepEqual(l.heading, previous.heading);
        assert.deepEqual(l.info, previous.info);
        assert.ok(art.width > previous.art.width && art.height > previous.art.height);
        assert.ok(art.y < previous.art.y, "smaller illustrations leave more blank space above");
      }
      previous = l;
    }
  }
});

test("the generated prompt uses the same ratio and reserves released space", () => {
  for (const style of illustrationStyles) for (const ratio of [20, 37, 40, 60]) {
    const prompt = illustrationRatioPrompt(style, ratio);
    assert.ok(prompt.includes(`전체 화면 면적의 ${ratio}%`));
    assert.ok(prompt.includes(`나머지 ${100 - ratio}%`));
    assert.ok(prompt.includes("전체 화면에서 삽화가 차지하는 비율"));
    assert.ok(prompt.includes("줄어든 영역은 빈 공간으로 남긴다"));
  }
  assert.equal(illustrationRatioPrompt(8, 40), "");
  assert.equal(illustrationRatioPrompt(13, 40), "");
});
