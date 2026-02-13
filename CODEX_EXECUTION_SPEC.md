# Codex Execution Spec — Agentic Wallet MVP

## Goal
Implement a runnable Next.js MVP for Coinbase Agentic Wallet + x402 demo under `projects/agentic-wallet-mvp`.

## Requirements
1. Create Next.js app with TypeScript + App Router.
2. Build API wrappers that execute:
   - `npx awal status --json`
   - `npx awal auth login <email> --json`
   - `npx awal auth verify <flowId> <otp> --json`
   - `npx awal address --json`
   - `npx awal balance --json`
   - `npx awal x402 bazaar search <query> --json`
3. Build UI pages:
   - `/` dashboard (status, address, balance)
   - `/auth` login/verify flow
   - `/buyer` x402 paid-call demo
   - `/seller` paid-endpoint demo status
4. Add `artifacts/` logging for each command call.
5. Add clear error handling and redaction for sensitive values.
6. Provide `npm run demo` command that starts app and prints usage.

## Non-negotiables
- No hardcoded secrets
- JSON-first parsing from `awal`
- Strong validation for amount/recipient inputs
- Transaction safety cap via env (`MAX_TX_USDC`)

## Deliverables
- Working code
- README setup + demo script
- `.env.example`
- Test checklist
