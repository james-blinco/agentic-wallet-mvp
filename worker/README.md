# Agentic Wallet Worker

Runs AWAL CLI in a standard server runtime (not Vercel serverless).

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```

## Required env
- `WORKER_API_KEY` (required)
- `WALLET_AUTH_EMAIL`
- `MAX_TX_USDC`
- `ALLOWED_X402_HOSTS`
- `ALLOWED_ORIGIN`

## Endpoints
- `GET /health`
- `GET /wallet/status`
- `GET /wallet/address`
- `GET /wallet/balance`
- `POST /wallet/login-init`
- `POST /wallet/login-verify`
- `POST /x402/search`
- `POST /x402/pay`

All endpoints require header: `x-worker-key: <WORKER_API_KEY>`.

## Deploy target
Railway/Fly/VM recommended.
