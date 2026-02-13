# FluxPay AI — Agentic Wallet MVP

## Purpose
Demonstrate a live AI-agent payment workflow using Coinbase Agentic Wallet + x402:
1) Agent wallet authenticates via OTP
2) Wallet gets funded (USDC on Base)
3) Agent calls a paid API endpoint (x402 buyer flow)
4) Agent can expose one paid endpoint (x402 seller flow)

## Architecture (current)
- `web/` (Next.js on Vercel): UI + API proxy layer
- `worker/` (Node/Express on Railway/Fly/VM): executes AWAL wallet/x402 commands

Reason: Vercel serverless cannot reliably execute AWAL CLI wallet operations.

## MVP scope
- Wallet ops via AWAL (`auth/status/address/balance`)
- Buyer demo: pay x402 endpoint and return paid response
- Seller demo notes + endpoint wiring pattern
- Minimal web UI

## Success criteria
- End-to-end payment flow works from deployed UI
- Proof captured (address, pre/post balance, paid tx hash)
- Reproducible env setup and deploy docs

## Repo layout
- `web/` Next.js app
- `worker/` wallet execution service
- `brand/` demo assets

## Status
- Vercel app deployed and live: `https://fluxpay-ai-mvp.vercel.app`
- Worker scaffold complete; pending deploy + env setup
