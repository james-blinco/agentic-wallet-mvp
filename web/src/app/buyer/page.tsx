'use client';

import { useState } from 'react';

export default function BuyerPage() {
  const [query, setQuery] = useState('weather api');
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);

  async function post(path: string, body: any) {
    const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return r.json();
  }

  return (
    <main style={{ maxWidth: 860, margin: '40px auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>x402 Buyer Demo</h1>
      <p>Search paid services, then pay a selected URL.</p>
      <div style={{ display: 'grid', gap: 8 }}>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="search query" />
        <button onClick={async () => setResult(await post('/api/x402/search', { query }))}>Search Bazaar</button>
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://paid-api-endpoint" />
        <button onClick={async () => setResult(await post('/api/x402/pay', { url }))}>Pay & Call API</button>
      </div>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </main>
  );
}
