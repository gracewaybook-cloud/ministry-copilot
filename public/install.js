const installButton = document.querySelector("#install-button");
const installStatus = document.querySelector("#install-status");
const installGuide = document.querySelector("#install-guide");
const instructions = document.querySelector("#install-instructions");
let installPrompt = null;
const browserBrands = navigator.userAgentData?.brands;
const isChrome = browserBrands
  ? browserBrands.some((brand) => brand.brand === "Google Chrome")
  : navigator.vendor === "Google Inc." && /Chrome\//.test(navigator.userAgent)
    && !/Edg\/|OPR\/|SamsungBrowser|Aside|Atlas/i.test(navigator.userAgent);

function showInstalled() {
  installPrompt = null;
  installButton.disabled = isChrome;
  installButton.textContent = isChrome ? "설치된 스튜디오" : "Chrome 설치 안내";
  installStatus.textContent = isChrome
    ? "다음부터 추가한 아이콘으로 Chrome 앱을 실행하세요."
    : "Chrome으로 열려면 Chrome에서 이 사이트를 다시 설치하세요.";
}

const standalone = window.matchMedia("(display-mode: standalone)");
if (standalone.matches || navigator.standalone === true) {
  showInstalled();
}
standalone.addEventListener("change", (event) => {
  if (event.matches) showInstalled();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  if (!isChrome) return;
  installPrompt = event;
  installButton.disabled = false;
  installButton.textContent = "바탕화면 바로가기";
});

window.addEventListener("appinstalled", showInstalled);

function showGuide() {
  const agent = navigator.userAgent;
  const isAppleMobile = /iPad|iPhone|iPod/.test(agent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isAppleMobile) {
    instructions.textContent = "Safari에서 이 페이지를 열고 공유 버튼을 누른 뒤 ‘홈 화면에 추가’를 선택하세요.";
  } else if (/Android/.test(agent)) {
    instructions.textContent = "Chrome에서 이 페이지를 열고 오른쪽 위 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요.";
  } else {
    instructions.textContent = "Chrome으로 실행되는 앱을 만들려면 Google Chrome에서 이 사이트 주소를 직접 열어 주세요. Chrome 오른쪽 위 ⋮ 메뉴 → ‘전송, 저장 및 공유’ → ‘페이지를 앱으로 설치’를 선택하거나, 이 페이지의 바로가기 버튼을 다시 누르세요. 기존에 다른 브라우저에서 만든 아이콘은 Chrome 설치 후 새 아이콘으로 교체해 주세요.";
  }
  installGuide.showModal();
}

installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    showGuide();
    return;
  }
  const prompt = installPrompt;
  installPrompt = null;
  installButton.disabled = true;
  try {
    const choice = await prompt.prompt();
    if (choice.outcome === "accepted") {
      installStatus.textContent = "설치를 요청했습니다. 브라우저의 안내를 확인하세요.";
    } else {
      installStatus.textContent = "설치가 취소되었습니다. 버튼을 눌러 추가 방법을 확인할 수 있습니다.";
    }
  } catch {
    showGuide();
  } finally {
    if (installButton.textContent !== "설치된 스튜디오") {
      installButton.disabled = false;
    }
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // Browser menu instructions remain available if registration fails.
  });
}
