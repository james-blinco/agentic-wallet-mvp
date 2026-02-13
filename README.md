# FluxPay AI — Agentic Wallet MVP

## Purpose
Demonstrate a live AI-agent payment workflow using Coinbase Agentic Wallet + x402:
1) Agent wallet authenticates via OTP
2) Wallet gets funded (USDC on Base)
3) Agent calls a paid API endpoint (x402 buyer flow)
4) Agent can expose one paid endpoint (x402 seller flow)

## Proposed demo brand
- Name: **FluxPay AI**
- Tagline: "Agents that can pay and get paid."

## MVP scope
- Wallet ops via `awal` CLI (auth, address, balance, send/trade optional)
- Buyer demo: call at least one x402 paid endpoint and return successful paid response
- Seller demo: expose one paid endpoint with pricing + settlement proof
- Minimal web UI for status + demo buttons

## Out-of-scope (v1)
- Production treasury automation
- Multi-wallet orchestration
- Custom settlement accounting
- Advanced compliance ops

## Success criteria
- End-to-end payment flow works from UI and CLI
- Demonstrable transaction/payment proof in logs
- Reproducible setup script + env template
- Deployable public demo URL

## Current status
- Planning complete
- Awaiting wallet auth OTP + deploy credentials for go-live
