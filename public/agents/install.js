(() => {
  let installPrompt;
  let installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const triggers = [...document.querySelectorAll('[data-install-studio]')];
  const sync = () => triggers.forEach(button => {
    button.hidden = installed;
    button.setAttribute('aria-label', '목회 에이전트 스튜디오 바탕화면 바로가기 설치');
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => { installed = true; installPrompt = null; sync(); });
  const showHelp = () => {
    let dialog = document.getElementById('studio-install-dialog');
    if (!dialog) {
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const android = /Android/.test(navigator.userAgent);
      const title = ios || android ? '홈 화면에 바로가기 추가' : '바탕화면에 바로가기 추가';
      const steps = ios
        ? ['Safari에서 이 사이트를 엽니다.', '공유 버튼에서 ‘홈 화면에 추가’를 선택합니다.', '이름을 확인하고 ‘추가’를 누릅니다.']
        : android
          ? ['Chrome에서 이 사이트를 엽니다.', '브라우저 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택합니다.', '‘추가’ 또는 ‘설치’를 눌러 완료합니다.']
          : ['Chrome 또는 Edge에서 이 사이트를 엽니다.', '주소창의 설치 아이콘이나 브라우저 메뉴의 설치·바로가기 기능을 선택합니다.', '이름을 ‘목회 에이전트 스튜디오’로 확인하고 추가합니다.'];
      dialog = document.createElement('dialog');
      dialog.id = 'studio-install-dialog';
      dialog.className = 'studio-install-dialog';
      dialog.setAttribute('aria-labelledby', 'studio-install-title');
      dialog.innerHTML = `<div class="install-dialog-top"><img src="/agents/icons/icon-192.png" alt="목회 에이전트 스튜디오 아이콘"><button type="button" class="install-close" aria-label="닫기">×</button></div><h2 id="studio-install-title">${title}</h2><p>다음부터는 아이콘을 눌러 바로 실행하세요.</p><ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol><a class="install-icon-download" href="/agents/icons/studio.ico" download="목회-에이전트-스튜디오.ico">아이콘 파일 다운로드</a><p class="install-tip">브라우저와 기기에 따라 메뉴 이름이 다를 수 있습니다. 설치 안내가 표시되지 않으면 주소를 북마크하거나 바탕화면으로 끌어 바로가기를 만들 수 있습니다.</p><button type="button" class="install-confirm">확인</button>`;
      document.body.append(dialog);
      dialog.querySelectorAll('button').forEach(button => button.addEventListener('click', () => dialog.close()));
      dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
    }
    dialog.showModal();
  };
  triggers.forEach(button => button.addEventListener('click', async () => {
    if (!installPrompt) { showHelp(); return; }
    const prompt = installPrompt;
    installPrompt = null;
    try { await prompt.prompt(); const choice = await prompt.userChoice; if (choice.outcome === 'accepted') { installed = true; sync(); } } catch { showHelp(); }
  }));
  sync();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/agents/sw.js').catch(() => {});
  }
})();
