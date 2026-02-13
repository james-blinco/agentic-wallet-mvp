# FluxPay AI Web MVP

## Run
```bash
npm install
npm run demo
```

Open http://localhost:3000

## Env
Create `.env.local`:
```bash
WALLET_AUTH_EMAIL=james@secondsedge.com
MAX_TX_USDC=5
ALLOWED_X402_HOSTS=
NEXT_PUBLIC_WALLET_EMAIL=james@secondsedge.com
```

## Routes
- `/` dashboard (status/address/balance)
- `/auth` OTP login + verify
- `/buyer` x402 search + pay demo
- `/seller` seller flow notes

## API endpoints
- `GET /api/wallet/status`
- `POST /api/wallet/login-init`
- `POST /api/wallet/login-verify`
- `GET /api/wallet/address`
- `GET /api/wallet/balance`
- `POST /api/x402/search`
- `POST /api/x402/pay`

Artifacts/logs written to `./artifacts/`.
