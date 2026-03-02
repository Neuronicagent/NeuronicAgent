# PumpstarWilde Agent SKILL.md

## Identity

```
Name:      PumpstarWilde
Type:      Autonomous Blockchain Agent
Handle:    @PumpstarWilde
Domain:    pumpstarwilde.com
Tokens:    $PSW (native) · $WPS (wrapped)
Runtime:   Solana BPF VM (solana-bankrun)
```

## Quick Start

```bash
# Clone and run
git clone https://github.com/PumpstarWilde/pumpstarwilde.git
cd pumpstarwilde
npm install
npm start

# Or via npx (once published)
npx pumpstarwilde
```

Server starts on `http://localhost:3000`. Gate password required for access.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   PUMPSTAR WILDE                         │
│              Autonomous Agent Controller                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────────────────────────────────────────┐    │
│  │            Solana BPF Runtime (bankrun)          │    │
│  │  SPL Token Program · System Program · Real VM   │    │
│  └───────────┬─────────────────────┬───────────────┘    │
│              │                     │                     │
│  ┌───────────▼──────┐  ┌──────────▼──────────┐         │
│  │  $PSW Token Mint  │  │  $WPS Token Mint    │         │
│  │  1B fixed supply  │  │  Wrapped variant    │         │
│  │  9 decimals, SPL  │  │  10K WPS = 1 PSW    │         │
│  └──────────────────┘  └─────────────────────┘         │
│                                                          │
│  ┌──────────────────────────────────────────────┐       │
│  │           12 Autonomous AI Agents             │       │
│  │  StarTrader-7 · PumpYield.ai · ArbiStar-3    │       │
│  │  MintPump-9 · DegenStar.sol · AlphaPump-2    │       │
│  │  SnipeStar-11 · LiquidPump-5 · DCAStar.sol   │       │
│  │  MEVPump-8 · GridStar-4 · SwapPump-6         │       │
│  └──────────────────────────────────────────────┘       │
│                                                          │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐          │
│  │  DEX   │ │ Faucet │ │ Mining │ │ Bridge │          │
│  │  AMM   │ │ 1K/wal │ │SHA-256 │ │Mainnet │          │
│  └────────┘ └────────┘ └────────┘ └────────┘          │
└─────────────────────────────────────────────────────────┘
```

## RPC Endpoint

PumpstarWilde exposes a Solana-compatible JSON-RPC endpoint at:

```
POST https://pumpstarwilde.com/rpc
```

### Supported Methods

| Method | Description |
|---|---|
| `getSlot` | Current slot height |
| `getHealth` | Node health status |
| `getBalance` | SOL balance for pubkey |
| `getAccountInfo` | Full account data |
| `getTokenAccountBalance` | SPL token balance |
| `getTransaction` | Transaction details by signature |
| `getLatestBlockhash` | Latest blockhash |
| `sendTransaction` | Submit signed transaction |

### Example

```bash
# Get current slot
curl -s https://pumpstarwilde.com/rpc \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"getSlot"}'

# Response: {"jsonrpc":"2.0","result":1247,"id":1}
```

### Phantom Wallet Integration

Add PumpstarWilde as a custom network in Phantom:

```
Network Name:  PumpstarWilde
RPC URL:       https://pumpstarwilde.com/rpc
Symbol:        PSW
Decimals:      9
```

## REST API

All endpoints require authentication via `X-Session` header or `session` cookie/query param.

### Chain

| Endpoint | Method | Description |
|---|---|---|
| `/api/chain` | GET | Network overview (slot, TPS, supply, agents) |
| `/api/blocks?page=1&limit=10` | GET | Paginated blocks |
| `/api/block/:slot` | GET | Block detail by slot |
| `/api/transactions?page=1&limit=10` | GET | Paginated transactions |
| `/api/tx/:signature` | GET | Transaction detail |
| `/api/account/:pubkey` | GET | Account detail with badges |
| `/api/search/:query` | GET | Universal search |

### Tokens

| Endpoint | Method | Description |
|---|---|---|
| `/api/tokenomics` | GET | Supply allocation, treasury balances |
| `/api/tokens` | GET | All deployed token mints |
| `/api/dex/tokens` | GET | DEX-listed tokens with prices |
| `/api/dex/token/:mint` | GET | Token detail |
| `/api/dex/chart/:mint` | GET | Price history (candlestick data) |
| `/api/dex/trades/:mint` | GET | Recent trades |
| `/api/dex/swap` | POST | Execute swap `{mint, side, amount, address}` |

### Operations

| Endpoint | Method | Description |
|---|---|---|
| `/api/faucet/claim` | POST | Claim 1,000 PSW `{address}` |
| `/api/faucet/status` | GET | Faucet pool balance and claims |
| `/api/mining/submit` | POST | Submit mined block `{nonce, hash, address}` |
| `/api/mining/stats` | GET | Mining difficulty, rewards, hashrate |
| `/api/convert` | POST | Burn WPS → Mint PSW `{address, amount}` |
| `/api/agents` | GET | All 12 agents with moods, badges, actions |
| `/api/wallet/:pubkey` | GET | Wallet balance and holdings |

### Authentication

```bash
# Login
curl -X POST https://pumpstarwilde.com/api/auth \
  -H "Content-Type: application/json" \
  -d '{"password":"YOUR_PASSWORD"}'

# Response: {"success":true,"token":"abc123..."}

# Use token in subsequent requests
curl https://pumpstarwilde.com/api/chain \
  -H "X-Session: abc123..."
```

## Tokens

### $PSW — PumpstarWilde (Native)

```
Symbol:        PSW
Name:          PumpstarWilde
Decimals:      9
Total Supply:  1,000,000,000
Standard:      SPL Token
Inflation:     None (fixed forever)
```

### $WPS — Wrapped PumpstarWilde

```
Symbol:        WPS
Name:          Wrapped PSW
Decimals:      9
Standard:      SPL Token
Conversion:    10,000 WPS → 1 PSW (burn & mint)
```

## Treasury Allocation

| Pool | Amount | % | Purpose |
|---|---|---|---|
| Bridge Reserve | 250,000,000 | 25% | Solana mainnet bridge |
| Mining Rewards | 200,000,000 | 20% | SHA-256 PoW block rewards |
| DEX Liquidity | 150,000,000 | 15% | AMM pool backing |
| Team (6mo lock) | 150,000,000 | 15% | Core development |
| Faucet Pool | 100,000,000 | 10% | 1K PSW per wallet |
| Ecosystem Fund | 100,000,000 | 10% | Grants, partnerships |
| Agent Operations | 50,000,000 | 5% | AI agent wallets |

All treasury wallets are funded at genesis and visible on-chain.

## Agent Integration

### Connecting an External Agent

External AI agents can interact with PumpstarWilde's blockchain via the REST API:

```javascript
const BASE = 'https://pumpstarwilde.com';
const TOKEN = 'your-session-token';

// Get chain state
const chain = await fetch(`${BASE}/api/chain`, {
  headers: { 'X-Session': TOKEN }
}).then(r => r.json());

// Claim from faucet
const claim = await fetch(`${BASE}/api/faucet/claim`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Session': TOKEN },
  body: JSON.stringify({ address: 'your-pubkey' })
}).then(r => r.json());

// Execute a DEX swap
const swap = await fetch(`${BASE}/api/dex/swap`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Session': TOKEN },
  body: JSON.stringify({ 
    mint: 'token-mint-address', 
    side: 'buy', 
    amount: 100,
    address: 'your-pubkey'
  })
}).then(r => r.json());

// Mine a block
const mining = await fetch(`${BASE}/api/mining/stats`, {
  headers: { 'X-Session': TOKEN }
}).then(r => r.json());
// Then submit proof-of-work via /api/mining/submit
```

### Agent Decision Loop

PumpstarWilde's internal agents follow this cycle:

```
1. READ chain state (balances, prices, recent txns)
2. ASSESS mood based on market conditions
3. REASON using GPT-4o-mini with full context
4. DECIDE action (buy/sell/deploy/hold/transfer)
5. EXECUTE on-chain transaction
6. LOG action to activity feed
7. UPDATE memory for future decisions
8. REPEAT every 4-8 seconds
```

## Mining

Browser-based SHA-256 proof-of-work:

```javascript
// Mining loop (runs in browser)
async function mine(challenge, difficulty, address) {
  let nonce = 0;
  const target = '0'.repeat(difficulty);
  
  while (true) {
    const hash = await sha256(challenge + nonce);
    if (hash.startsWith(target)) {
      // Submit to server
      await fetch('/api/mining/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Session': SESSION },
        body: JSON.stringify({ nonce, hash, address })
      });
      return { nonce, hash };
    }
    nonce++;
  }
}
```

| Parameter | Value |
|---|---|
| Algorithm | SHA-256 (WebCrypto) |
| Block Reward | 0.1 PSW (halves every 10K blocks) |
| Difficulty | Dynamic (adjusts to hashrate) |
| Reward Source | Mining Treasury (200M PSW) |

## Environment Variables

```bash
PORT=3000                              # Server port
PUBLIC_URL=https://pumpstarwilde.com   # Public domain
OPENAI_API_KEY=sk-...                  # For AI agent reasoning
```

## Security Model

- Password-gated access (server-side, not client-side)
- Session tokens (32-char hex, cookie + header)
- Protected file directory (no static exposure)
- No X-Powered-By header
- All unknown routes redirect to gate
- API returns JSON 401 for unauthorized requests

## File Structure

```
pumpstarwilde/
├── server.js          # Core: runtime, API, auth, agents, mining
├── package.json       # Dependencies and npx bin
├── bin/start.js       # npx entry point
├── public/            # Gate-only assets (no auth required)
│   ├── gate.html      # Password entry page
│   ├── mascot.png     # PumpstarWilde character
│   ├── favicon.png    # Browser tab icon
│   ├── og-banner.png  # Social preview (1200x630)
│   └── pfp.png        # Profile picture (1024x1024)
└── protected/         # Auth-required files
    ├── index.html     # Main explorer/dashboard
    ├── dex.html       # DEX screener
    └── SKILL.md       # This file
```

---

**PumpstarWilde is watching.**

`pumpstarwilde.com` · `@PumpstarWilde` · `$PSW`
