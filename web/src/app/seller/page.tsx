export default function SellerPage() {
  return (
    <main style={{ maxWidth: 860, margin: '40px auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>x402 Seller Demo (Planned)</h1>
      <p>Next step: expose a paid endpoint and verify 402 → payment → 200 flow.</p>
      <ol>
        <li>Define one endpoint + price</li>
        <li>Return 402 with PAYMENT-REQUIRED</li>
        <li>Verify PAYMENT-SIGNATURE via facilitator</li>
        <li>Settle and return PAYMENT-RESPONSE</li>
      </ol>
    </main>
  );
}
