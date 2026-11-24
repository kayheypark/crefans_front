'use client';

import {useEffect, useRef, useState} from 'react';
import {requestIdentityVerification} from '@portone/browser-sdk/v2';
import {identityRequestKey, identityResultKey, type IdentityRequest} from '@/lib/api/identity';

export default function InicisIdentityPage() {
  const [request, setRequest] = useState<IdentityRequest | null>(null);
  const [message, setMessage] = useState('');
  const busy = useRef(false);

  function finish(id: string, success: boolean) {
    localStorage.setItem(identityResultKey(id), success ? 'complete' : 'failed');
    sessionStorage.removeItem(identityRequestKey);
    setRequest(null);
    setMessage('원래 화면으로 돌아가 주세요.');
    window.close();
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(identityRequestKey);
    if (!saved) { setMessage('원래 화면에서 본인확인을 다시 시작해 주세요.'); return; }
    const data: IdentityRequest = JSON.parse(saved);
    const query = new URLSearchParams(location.search);
    if (query.has('identityVerificationId') || query.has('code')) {
      finish(data.identityVerificationId, !query.get('code') && query.get('identityVerificationId') === data.identityVerificationId);
    } else setRequest(data);
  }, []);

  async function start() {
    if (!request || busy.current) return;
    busy.current = true;
    setMessage('인증창을 열고 있어요.');
    try {
      const response = await requestIdentityVerification({
        ...request, redirectUrl: location.origin + location.pathname,
        bypass: {inicisUnified: {flgFixedUser: 'N'}},
      });
      if (response) finish(request.identityVerificationId, !response.code && response.identityVerificationId === request.identityVerificationId);
    } catch { finish(request.identityVerificationId, false); }
  }

  return <main style={{maxWidth: 420, margin: '10vh auto', padding: 24}}>
    <h1>KG이니시스 본인확인</h1>
    {request && <button type="button" onClick={start}>본인확인 시작하기</button>}
    <p role="status">{message}</p>
  </main>;
}
