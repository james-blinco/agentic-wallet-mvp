'use client';

import { useState } from 'react';

async function call(path: string, init?: RequestInit) {
  const r = await fetch(path, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });
  return r.json();
}

export default function Home() {
  const [status, setStatus] = useState<any>(null);
  const [address, setAddress] = useState<any>(null);
  const [balance, setBalance] = useState<any>(null);

  return (
    <main style={{ maxWidth: 860, margin: '40px auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>FluxPay AI — Agentic Wallet MVP</h1>
      <p>Agents that can pay and get paid. Demo dashboard.</p>
      <div style={{ display: 'flex', gap: 12, margin: '16px 0', flexWrap: 'wrap' }}>
        <button onClick={async () => setStatus(await call('/api/wallet/status'))}>Wallet Status</button>
        <button onClick={async () => setAddress(await call('/api/wallet/address'))}>Wallet Address</button>
        <button onClick={async () => setBalance(await call('/api/wallet/balance'))}>Wallet Balance</button>
      </div>
      <p><a href="/auth">Auth flow</a> · <a href="/buyer">x402 Buyer demo</a> · <a href="/seller">x402 Seller notes</a></p>
      <pre>{JSON.stringify({ status, address, balance }, null, 2)}</pre>
    </main>
  );
}
