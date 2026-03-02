# ⬡ NEURONIC — Super-Intelligence Blockchain Explorer

A monochrome CRT-styled blockchain explorer with neural network aesthetics, live world map node tracking, and full chain exploration capabilities.

## Features

- **CRT Monochrome Design** — Pure black & white phosphor aesthetic with scanlines, vignette, and flicker effects
- **Neural Brain Logo** — Procedurally generated neural network visualization
- **Live World Map** — Tracks all visitors/nodes by IP geolocation, shows connections between nodes
- **Block Explorer** — Browse blocks, transactions, addresses
- **Faucet** — Server-side token distribution (no gas required from users)
- **Token Registry** — View all deployed tokens from the factory contract
- **Network Config** — Quick-connect info for agents and wallets

## Stack

- **Backend**: Express.js + ethers.js v6
- **Frontend**: Vanilla HTML/CSS/JS (single-file SPA)
- **Geo Tracking**: ip-api.com (free tier, no key needed)
- **Deployment**: Render.com ready

## Quick Start

```bash
npm install
node server.js
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `SHELL_RPC` | `http://127.0.0.1:8545` | Your chain RPC endpoint |
| `PORT` | `3000` | Server port |
| `CHAIN_ID` | `5765` | Chain ID |
| `DEPLOYER_KEY` | Hardhat #0 | Private key for faucet funding |
| `FAUCET_ADDR` | `0x5FbDB...` | Faucet contract address |
| `FACTORY_ADDR` | `0xe7f17...` | Token factory contract address |
| `SWAP_ADDR` | `0x9fE46...` | DEX contract address |

## Deploy to Render

1. Push this repo to GitHub
2. Create a new Web Service on Render
3. Set environment variables (especially `SHELL_RPC` to your node's public IP)
4. Deploy — it will auto-install and start

## API Endpoints

- `GET /api/chain` — Chain stats
- `GET /api/blocks` — Latest blocks
- `GET /api/block/:id` — Block detail
- `GET /api/tx/:hash` — Transaction detail
- `GET /api/address/:addr` — Address detail
- `POST /api/faucet/claim` — Claim faucet tokens
- `GET /api/faucet/status` — Faucet pool info
- `GET /api/tokens` — Deployed tokens list
- `GET /api/nodes` — World map node data (geo + IP)
- `POST /api/nodes/register` — Register a node explicitly
- `GET /api/search/:query` — Search blocks/txs/addresses
