(() => {
  const buttonStates = new WeakMap();
  let noticeTimer;
  function notify(message, success) {
    let notice = document.getElementById('studio-copy-feedback');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'studio-copy-feedback';
      notice.className = 'studio-copy-feedback';
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      notice.setAttribute('aria-atomic', 'true');
      document.body.append(notice);
    }
    notice.dataset.state = success ? 'success' : 'error';
    const title = document.createElement('strong');
    title.textContent = success ? '✓ 복사 완료' : '복사 확인이 필요합니다';
    const body = document.createElement('span');
    body.textContent = message;
    notice.replaceChildren(title, body);
    notice.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 5000);
  }
  window.studioCopyPrompt = async ({field, button, status}) => {
    const content = field?.value || '';
    if (!content.trim()) { notify('먼저 설정을 입력해 프롬프트를 만들어 주세요.', false); return false; }
    let copied = false;
    try { await navigator.clipboard.writeText(content); copied = true; }
    catch {
      field.focus(); field.select();
      try { copied = document.execCommand('copy'); } catch {}
    }
    const message = copied
      ? '프롬프트가 복사되었습니다. ChatGPT Work 창에 붙여 넣으세요.'
      : '자동 복사가 제한되어 내용을 선택했습니다. 복사 메뉴 또는 Ctrl/Cmd+C로 복사해 주세요.';
    notify(message, copied);
    if (status) status.textContent = message;
    if (copied && button) {
      let state = buttonStates.get(button);
      if (!state) { state = {html: button.innerHTML}; buttonStates.set(button, state); }
      clearTimeout(state.timer);
      button.textContent = '✓ 복사 완료';
      state.timer = setTimeout(() => { button.innerHTML = state.html; }, 3000);
    }
    return copied;
  };
})();
