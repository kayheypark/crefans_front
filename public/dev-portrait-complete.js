(async function () {
  const params = new URLSearchParams(location.search);
  history.replaceState(null, '', location.pathname);
  const status = document.getElementById('status');
  const retry = document.getElementById('retry');
  if (location.hostname !== 'www-dev.crefans.com' || params.get('resultCode') !== '10000' || !params.get('bytedToken')) {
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
      status.textContent = '인증 결과를 저장했어요. 영상 편집 탭으로 돌아가 주세요.';
    } catch {
      status.textContent = '인증 결과를 저장하지 못했어요. 로그인 상태를 확인하고 다시 시도해 주세요.';
      retry.hidden = false;
    }
  }
  retry.onclick = save;
  await save();
})();
