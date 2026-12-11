'use client';

import {Action} from '@/components/crefans/ServiceUI';
import styles from './identity.module.css';
import {useEffect, useRef, useState} from 'react';
import {requestIdentityVerification} from '@portone/browser-sdk/v2';
import {verifyIdentity, identityRequestKey, identityResultKey, type IdentityRequest} from '@/lib/api/identity';

export default function InicisIdentityPage() {
  const [request, setRequest] = useState<IdentityRequest | null>(null);
  const [message, setMessage] = useState('');
  const [devStart,setDevStart]=useState(false);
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
    if (!saved && location.hostname===process.env.NEXT_PUBLIC_DEV_HOST && !location.search){setDevStart(true);return;}
    if (!saved) { setMessage('원래 화면에서 본인확인을 다시 시작해 주세요.'); return; }
    const data: IdentityRequest = JSON.parse(saved);
    const query = new URLSearchParams(location.search);
    if (query.has('identityVerificationId') || query.has('code')) {
      finish(data.identityVerificationId, !query.get('code') && query.get('identityVerificationId') === data.identityVerificationId);
    } else if (data.identityVerificationId.startsWith('kcp')) {
      void start(data);
    } else setRequest(data);
  }, []);

  async function start(data: IdentityRequest) {
    if (busy.current) return;
    busy.current = true;
    if (!data.identityVerificationId.startsWith('kcp')) setMessage('인증창을 열고 있어요.');
    try {
      const response = await requestIdentityVerification({
        ...data, ...(data.identityVerificationId.startsWith('kcp') ? {windowType:{pc:'REDIRECTION',mobile:'REDIRECTION'} as const} : {}), redirectUrl: location.origin + location.pathname,
        ...(data.identityVerificationId.startsWith('kcp') ? {} : {bypass: {inicisUnified: {flgFixedUser: 'N'}} as const}),
      });
      if (response) finish(data.identityVerificationId, !response.code && response.identityVerificationId === data.identityVerificationId);
    } catch { finish(data.identityVerificationId, false); }
  }

  if (!request && !devStart && !message) return null;

  return <main className={styles.page}>
    {(request || devStart) && <h1>휴대폰 본인확인</h1>}
    {(request || devStart) && <p>이용 중인 통신사를 선택하고 본인확인을 진행해 주세요.</p>}
    {devStart && <Action type="button" onClick={async()=>{setDevStart(false);try{const result=await verifyIdentity('signup');setMessage(result.success?'본인확인이 완료됐어요.':result.errorMessage);}finally{setDevStart(true);}}}>개발 본인확인 시작하기</Action>}
    {request && <Action type="button" onClick={()=>void start(request)}>본인확인 시작하기</Action>}
    <p role="status">{message}</p>
  </main>;
}
