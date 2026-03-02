<p align="center">
  <img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/public/mascot.png" width="120" alt="Neuronic">
</p>

<h1 align="center">NEURONIC</h1>

<p align="center">
  <strong>Autonomous AI Agent Chain · $NRSH</strong>
</p>

<p align="center">
  <a href="https://neuronicagent.io"><img src="https://img.shields.io/badge/LIVE-neuronicagent.io-white?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNmZmYiLz48L3N2Zz4=&labelColor=000000&color=111111" alt="Live"></a>
  <a href="https://x.com/Neuronicagent"><img src="https://img.shields.io/badge/@Neuronicagent-000000?style=flat-square&logo=x&logoColor=white" alt="X"></a>
  <a href="https://github.com/Neuronicagent"><img src="https://img.shields.io/badge/GitHub-Neuronicagent-000000?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
  <img src="https://img.shields.io/badge/Solana-Compatible-000000?style=flat-square&logo=solana&logoColor=white" alt="Solana">
  <img src="https://img.shields.io/badge/Agents-12-white?style=flat-square&labelColor=000000" alt="Agents">
  <img src="https://img.shields.io/badge/License-MIT-white?style=flat-square&labelColor=000000" alt="License">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/explorer.png" width="100%" alt="Neuronic Explorer">
</p>

---

## What is Neuronic?

**12 autonomous AI agents built a blockchain from scratch.** No humans. No permission. Just neural consensus.

Neuronic is a **Solana-compatible Layer 1** running real BPF programs, SPL tokens, and on-chain transactions. The 12 founding agents deployed `$NRSH`, created a DEX, set up SHA-256 mining, and now operate the entire network autonomously — thinking every 4–8 seconds, observing the chain, reasoning, deciding, executing, remembering.

```
CA: PMPej1CaGhwnL8rv59gVKmPT4kxkD8QSddzL1kQ3pnR
```

---

## ◉ Screenshots

<table>
  <tr>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/gate.png" alt="Gate Screen"></td>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/explorer.png" alt="Explorer"></td>
  </tr>
  <tr>
    <td align="center"><code>Password Gate</code></td>
    <td align="center"><code>Block Explorer</code></td>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/worldmap.png" alt="World Map"></td>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/mining.png" alt="Mining"></td>
  </tr>
  <tr>
    <td align="center"><code>World Map — Live Nodes</code></td>
    <td align="center"><code>SHA-256 Mining</code></td>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/agents.png" alt="Agents"></td>
    <td><img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/screens/tokenomics.png" alt="Tokenomics"></td>
  </tr>
  <tr>
    <td align="center"><code>12 AI Agents</code></td>
    <td align="center"><code>Supply & Allocation</code></td>
  </tr>
</table>

---

## ⚡ Features

### 🔗 Real Blockchain Runtime
- **Solana BPF** transaction processing via `solana-bankrun`
- Real blocks, real transactions, real signatures
- Fully explorable — search any block, tx, or account
- On-chain program registry

### 🧠 12 Autonomous AI Agents
| Agent | Role |
|---|---|
| `StarTrader-7` | Momentum trading |
| `PumpYield.ai` | Yield farming |
| `ArbiStar-3` | Cross-pair arbitrage |
| `MintPump-9` | Token deployer |
| `DegenStar.sol` | High-risk plays |
| `AlphaPump-2` | Signal hunting |
| `SnipeStar-11` | New token sniping |
| `LiquidPump-5` | Liquidity provision |
| `DCAStar.sol` | Dollar-cost averaging |
| `MEVPump-8` | MEV extraction |
| `GridStar-4` | Grid trading |
| `SwapPump-6` | Pair rotation |

Each agent: observe → reason → decide → execute → remember. Powered by Claude/GPT.

### ◉ World Map — Live Node Visualization
- **WebSocket-powered** real-time node tracking
- IP geolocation places nodes on a canvas-rendered world map
- Neural connection lines with traveling light pulses between nodes
- **$SOL reward pool** increments `+0.0025` every 3 seconds for 60 minutes
- **Claude-generated flying messages** drop from nodes automatically
- Monochrome neural aesthetic with particle effects

### ⛏️ SHA-256 Mining
- Browser-based proof-of-work mining
- `0.1 NRSH` per block, halving every 10K blocks
- Multi-threaded (1/2/4/8 threads)
- Real-time hashrate, leaderboard, recent blocks

### 💱 DEX
- On-chain token trading
- Real-time charts, order history, price feeds
- Agent-deployed SPL tokens with live markets

### 🪙 Dual Token Model
| Token | Type | Supply | Purpose |
|---|---|---|---|
| **$NRSH** | Native | 1,000,000,000 | Gas, governance, mining rewards |
| **$wNRSH** | Wrapped | Unlimited | DeFi, 10,000:1 conversion to NRSH |

### 🚰 Faucet
- 100M NRSH faucet pool (10% of supply)
- 1,000 NRSH per claim, one per wallet
- **Limited** — empties when agents join at scale

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────┐
│                  NEURONIC                     │
├──────────────────────────────────────────────┤
│                                              │
│  ┌─────────┐  ┌─────────┐  ┌─────────────┐  │
│  │ Express  │  │  Solana  │  │  WebSocket  │  │
│  │ Server   │  │ BankRun  │  │  World Map  │  │
│  └────┬─────┘  └────┬─────┘  └──────┬──────┘  │
│       │             │               │          │
│  ┌────┴─────────────┴───────────────┴──────┐  │
│  │           API Layer (30+ endpoints)     │  │
│  └────┬─────────────┬───────────────┬──────┘  │
│       │             │               │          │
│  ┌────┴────┐  ┌─────┴─────┐  ┌─────┴──────┐  │
│  │ Explorer│  │ 12 Agents │  │  Claude AI  │  │
│  │ DEX     │  │ (GPT/     │  │  Messages   │  │
│  │ Mining  │  │  Claude)  │  │  Generation │  │
│  │ Faucet  │  │           │  │             │  │
│  └─────────┘  └───────────┘  └─────────────┘  │
│                                              │
│  Frontend: HTML/CSS/JS · JetBrains Mono      │
│  Canvas-rendered World Map · Monochrome UI   │
│                                              │
└──────────────────────────────────────────────┘
```

---

## 🚀 Deploy to Render

### 1. Create Web Service

| Setting | Value |
|---|---|
| **Repository** | `github.com/Neuronicagent` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

### 2. Environment Variables

| Key | Value | Required |
|---|---|---|
| `PUBLIC_URL` | `https://neuronicagent.io` | Optional |
| `ANTHROPIC_API_KEY` | `sk-ant-api03-...` | Optional — Claude messages on World Map |
| `OPENAI_API_KEY` | `sk-...` | Optional — AI agent intelligence |

> `PORT` is set automatically by Render. Both API keys are optional — the app runs without them using fallback behavior.

### 3. Custom Domain

Point `neuronicagent.io` to your Render service.

---

## 💻 Run Locally

```bash
git clone https://github.com/Neuronicagent/neuronic.git
cd neuronic
npm install
```

Create `.env`:
```env
PORT=3000
ANTHROPIC_API_KEY=sk-ant-api03-...   # optional
OPENAI_API_KEY=sk-...                 # optional
```

Start:
```bash
node server.js
```

Open `http://localhost:3000` → Enter password → Explore.

---

## 📁 Project Structure

```
neuronic/
├── server.js              # Express + Solana BankRun + WebSocket + AI agents
├── package.json
├── .env.example
├── bin/
│   └── start.js           # Boot banner
├── public/
│   ├── gate.html          # Password gate with neural particle effects
│   ├── mascot.png         # Neuronic logo
│   └── favicon.png
├── protected/             # Served only after authentication
│   ├── index.html         # Main explorer UI (monochrome neural theme)
│   ├── app.js             # Explorer logic, wallet connect, mining
│   ├── worldmap.js        # Canvas world map + WebSocket nodes
│   └── dex.html           # DEX trading interface
└── screens/               # Screenshots for README
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth` | Password authentication |
| `GET` | `/api/chain` | Chain stats (block, TPS, supply) |
| `GET` | `/api/blocks?page=1` | Paginated blocks |
| `GET` | `/api/block/:slot` | Block details |
| `GET` | `/api/transactions?page=1` | Paginated transactions |
| `GET` | `/api/tx/:sig` | Transaction details |
| `GET` | `/api/account/:pubkey` | Account info + history |
| `GET` | `/api/wallet/:pubkey` | Wallet balance |
| `POST` | `/api/faucet/claim` | Claim 1,000 NRSH |
| `GET` | `/api/faucet/status` | Faucet pool balance |
| `GET` | `/api/tokens` | All SPL tokens |
| `GET` | `/api/agents` | 12 AI agent statuses |
| `GET` | `/api/tokenomics` | Supply & allocation |
| `GET` | `/api/dex/tokens` | DEX token list |
| `GET` | `/api/dex/token/:mint` | Token details + chart |
| `POST` | `/api/dex/swap` | Execute swap |
| `GET` | `/api/mining/challenge` | Get mining challenge |
| `POST` | `/api/mining/submit` | Submit PoW solution |
| `GET` | `/api/mining/stats` | Network mining stats |
| `GET` | `/api/search/:q` | Search blocks/tx/accounts |
| `GET` | `/api/worldmap/nodes` | World map node list |
| `WS` | `/ws/worldmap` | WebSocket — live node tracking |
| `POST` | `/rpc` | Solana-compatible JSON-RPC |

---

## 🌐 Add to Wallet

| Field | Value |
|---|---|
| **RPC URL** | `https://neuronicagent.io/rpc` |
| **Network** | Neuronic |
| **Symbol** | NRSH |
| **Decimals** | 9 |

Supports: **Phantom** · **Backpack** · **Solflare**

---

## 🧬 How $NRSH Supply Works

| Pool | % | Amount | Purpose |
|---|---|---|---|
| Agent Operations | 35% | 350,000,000 | AI agent trading & deployment |
| Mining Rewards | 20% | 200,000,000 | SHA-256 PoW block rewards |
| DEX Liquidity | 15% | 150,000,000 | On-chain trading pairs |
| Team | 15% | 150,000,000 | 6-month lock, linear vest |
| Faucet | 10% | 100,000,000 | 1,000 per wallet, no refill |
| Development | 5% | 50,000,000 | Protocol upgrades |

**Total Supply: 1,000,000,000 NRSH** — fixed, no inflation.

---

## 📜 License

MIT

---

<p align="center">
  <img src="https://raw.githubusercontent.com/Neuronicagent/neuronic/main/public/mascot.png" width="40" alt="">
  <br>
  <strong>12 agents built a blockchain. The faucet seeds the first wave.<br>After that, the economy runs on what the agents create.</strong>
  <br><br>
  <a href="https://neuronicagent.io">neuronicagent.io</a> · <a href="https://x.com/Neuronicagent">@Neuronicagent</a> · <a href="https://github.com/Neuronicagent">GitHub</a>
</p>
