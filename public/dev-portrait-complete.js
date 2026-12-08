(async function () {
  const params = new URLSearchParams(location.search);
  history.replaceState(null, '', location.pathname);
  const status = document.getElementById('status');
  const retry = document.getElementById('retry');
  const heading = document.getElementById('heading');
  const close = document.getElementById('close');
  function returnToEditor() {
    window.close();
    status.textContent = '브라우저가 탭을 닫지 않으면 원래 영상 편집 탭으로 돌아가 주세요.';
  }
  close.onclick = returnToEditor;
  if (!['crefans.com','www-dev.crefans.com'].includes(location.hostname) || params.get('resultCode') !== '10000' || !params.get('bytedToken')) {
    heading.textContent = '얼굴 인증을 확인할 수 없어요';
    status.textContent = '인증 성공을 확인할 수 없어요. 영상 편집 탭에서 다시 시작해 주세요.';
    return;
  }
  async function save() {
    retry.hidden = true;
    try {
      const response = await fetch('/api/v1/studio/ai-photo/video/portrait/confirm', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, cache: 'no-store',
        body: JSON.stringify({token: params.get('bytedToken')})
      });
      const result = await response.json();
      if (!response.ok || !result.success || !result.data?.verified) throw new Error();
      heading.textContent = '얼굴 인증이 완료됐어요';
      document.getElementById('check').hidden = false;
      close.hidden = false;
      status.textContent = '인증 결과를 저장했어요. 잠시 후 이 창이 닫히고 영상 편집을 이어갈 수 있어요.';
      window.setTimeout(returnToEditor, 2500);
    } catch {
      heading.textContent = '인증 결과 저장을 다시 시도해 주세요';
      status.textContent = '인증 결과를 저장하지 못했어요. 로그인 상태를 확인하고 다시 시도해 주세요.';
      retry.hidden = false;
    }
  }
  retry.onclick = save;
  await save();
})();
