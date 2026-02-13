# Agentic Wallet MVP Plan (Meticulous)

## Objective
Launch a public mini-MVP showing an AI agent using Coinbase Agentic Wallet + x402 to pay for and monetize API calls.

## Why this matters
Proves SecondsEdge can build autonomous payment-native agent workflows, not just talk about them.

## Constraints
- Use Coinbase Agentic Wallet + x402 stack
- Keep launch <= 2 days
- Keep code modular so it can be moved into secondsedge.com/projects later

## Architecture
- Frontend: Next.js mini app (`/projects/fluxpay-ai`)
- Backend API routes:
  - `GET /api/wallet/status`
  - `POST /api/wallet/login-init`
  - `POST /api/wallet/login-verify`
  - `GET /api/wallet/address`
  - `GET /api/wallet/balance`
  - `POST /api/x402/pay` (buyer demo)
  - `POST /api/x402/monetize` (seller demo bootstrap)
- Runtime command wrapper around `npx awal ... --json`
- Persistent logs/artifacts in `./artifacts/`

## Milestones
1. **M0 Setup (today)**
   - Scaffold app, env template, wallet wrapper service, logo/brand assets
2. **M1 Wallet auth + funding**
   - Initiate login with chosen email
   - Verify OTP
   - Share Base wallet address for funding (USDC/ETH)
3. **M2 Buyer flow live**
   - Search x402 bazaar service
   - Execute paid request with proof in UI
4. **M3 Seller flow live**
   - Stand up paid endpoint
   - Verify payment-required -> payment -> response cycle
5. **M4 Deploy**
   - Deploy to Vercel/Render
   - Smoke test from external network

## Security checklist
- Never store OTP in code/logs
- Store secrets in env only
- Cap transaction amounts in config
- Maintain allowlist of payable domains
- Add clear warning banner: demo wallet only

## Demo script (for investor/client)
1) Open dashboard
2) Show wallet unauthenticated
3) Login via OTP
4) Show wallet address + balance
5) Trigger paid API call (x402)
6) Show payment response + proof
7) Trigger own paid endpoint
8) Show incoming payment event

## Required inputs from boss
- Preferred wallet auth email (`james@secondsedge.com` or dedicated demo inbox)
- Funding amount for demo wallet (suggestion: 20 USDC + small ETH buffer)
- Deployment target (Vercel preferred)
- Domain/subdomain choice for demo
