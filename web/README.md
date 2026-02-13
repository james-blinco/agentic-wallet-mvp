# FluxPay AI Web MVP

## What changed
Vercel no longer runs AWAL directly. The web app now proxies wallet/x402 actions to a separate **worker service**.

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Env (`.env.local`)
```bash
WALLET_AUTH_EMAIL=james@secondsedge.com
MAX_TX_USDC=5
ALLOWED_X402_HOSTS=xx402.vercel.app,padelmaps.org
NEXT_PUBLIC_WALLET_EMAIL=james@secondsedge.com

# required for live API actions
WALLET_WORKER_URL=http://localhost:8080
WALLET_WORKER_KEY=replace-with-long-random-secret
```

## Routes
- `/` dashboard (status/address/balance)
- `/auth` OTP login + verify
- `/buyer` x402 search + pay demo
- `/seller` seller flow notes

## API endpoints (proxied)
- `GET /api/wallet/status`
- `POST /api/wallet/login-init`
- `POST /api/wallet/login-verify`
- `GET /api/wallet/address`
- `GET /api/wallet/balance`
- `POST /api/x402/search`
- `POST /api/x402/pay`

All routes call `WALLET_WORKER_URL` with `x-worker-key`.
