'use client';

import { useState } from 'react';

export default function AuthPage() {
  const [email, setEmail] = useState(process.env.NEXT_PUBLIC_WALLET_EMAIL || 'james@secondsedge.com');
  const [flowId, setFlowId] = useState('');
  const [otp, setOtp] = useState('');
  const [result, setResult] = useState<any>(null);

  return (
    <main style={{ maxWidth: 860, margin: '40px auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>Wallet Authentication</h1>
      <p>Step 1: send OTP to email. Step 2: verify OTP + flow ID.</p>
      <div style={{ display: 'grid', gap: 8, maxWidth: 560 }}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
        <button onClick={async () => {
          const r = await fetch('/api/wallet/login-init', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
          const j = await r.json();
          setResult(j);
          const fid = j?.data?.flowId || j?.data?.flow_id || '';
          if (fid) setFlowId(fid);
        }}>Send OTP</button>

        <input value={flowId} onChange={e => setFlowId(e.target.value)} placeholder="flowId" />
        <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="6-digit OTP" />
        <button onClick={async () => {
          const r = await fetch('/api/wallet/login-verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ flowId, otp }) });
          setResult(await r.json());
        }}>Verify OTP</button>
      </div>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </main>
  );
}
