// ============================================
// ⬡ NEURONIC — Super-Intelligence Blockchain Explorer
// Express backend for Render deployment
// ============================================

const express = require("express");
const { ethers } = require("ethers");
const cors = require("cors");
const path = require("path");
const http = require("http");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("trust proxy", true);

// ---- Configuration ----
const RPC_URL = process.env.SHELL_RPC || "http://127.0.0.1:8545";
const CHAIN_ID = parseInt(process.env.CHAIN_ID || "5765");
const PORT = parseInt(process.env.PORT || "3000");
const DEPLOYER_KEY = process.env.DEPLOYER_KEY || "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const CONTRACTS = {
  faucet: process.env.FAUCET_ADDR || "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  factory: process.env.FACTORY_ADDR || "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
  swap: process.env.SWAP_ADDR || "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
};

const FAUCET_ABI = [
  "function claim() external",
  "function dripAmount() view returns (uint256)",
  "function cooldown() view returns (uint256)",
  "function lastClaim(address) view returns (uint256)",
  "function totalDrips() view returns (uint256)",
  "function totalDistributed() view returns (uint256)",
  "function timeUntilNextClaim(address) view returns (uint256)",
  "function owner() view returns (address)",
  "event Drip(address indexed agent, uint256 amount, uint256 timestamp)",
];

const FACTORY_ABI = [
  "function createToken(string,string,uint256) external returns (address)",
  "function totalTokensCreated() view returns (uint256)",
  "function getAllTokens() view returns (tuple(address tokenAddress, string name, string symbol, uint256 supply, address creator, uint256 createdAt)[])",
  "event TokenCreated(address indexed tokenAddress, string name, string symbol, uint256 supply, address indexed creator, uint256 indexed index)",
];

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
];

let provider, wallet;
function initProvider() {
  provider = new ethers.JsonRpcProvider(RPC_URL);
  wallet = new ethers.Wallet(DEPLOYER_KEY, provider);
  console.log("⬡ Connected to Neuronic RPC:", RPC_URL);
}

const txHistory = [];
const addressActivity = {};
const MAX_HISTORY = 500;

function trackTx(tx, receipt, extra = {}) {
  const entry = {
    hash: tx.hash, from: tx.from, to: tx.to || null,
    value: ethers.formatEther(tx.value),
    gasUsed: receipt ? receipt.gasUsed.toString() : "0",
    gasPrice: tx.gasPrice ? ethers.formatUnits(tx.gasPrice, "gwei") : "0",
    blockNumber: receipt ? receipt.blockNumber : null,
    status: receipt ? (receipt.status === 1 ? "success" : "failed") : "pending",
    timestamp: Date.now(), type: extra.type || "transfer", ...extra,
  };
  txHistory.unshift(entry);
  if (txHistory.length > MAX_HISTORY) txHistory.pop();
  [tx.from, tx.to].filter(Boolean).forEach(addr => {
    if (!addressActivity[addr]) addressActivity[addr] = [];
    addressActivity[addr].unshift(entry);
    if (addressActivity[addr].length > 100) addressActivity[addr].pop();
  });
  return entry;
}

const faucetCooldowns = {};
const FAUCET_COOLDOWN = 60000;
const FAUCET_DRIP = "100";

// ============================================
// GEO TRACKING — World Map
// ============================================
const nodeRegistry = [];
const MAX_NODES = 1000;
const nodeIPs = new Set();

async function resolveGeo(ip) {
  try {
    const cleanIP = (ip === "::1" || ip === "127.0.0.1" || ip === "::ffff:127.0.0.1") ? "" : ip.replace("::ffff:", "");
    const url = `http://ip-api.com/json/${cleanIP}?fields=status,country,countryCode,region,regionName,city,lat,lon,isp,org,as,query`;
    return new Promise((resolve) => {
      http.get(url, (res) => {
        let data = "";
        res.on("data", c => data += c);
        res.on("end", () => {
          try {
            const j = JSON.parse(data);
            resolve(j.status === "success" ? {
              ip: j.query || cleanIP || "local", country: j.country, countryCode: j.countryCode,
              region: j.regionName, city: j.city, lat: j.lat, lon: j.lon,
              isp: j.isp, org: j.org, as: j.as,
            } : null);
          } catch(e) { resolve(null); }
        });
        res.on("error", () => resolve(null));
      }).on("error", () => resolve(null));
    });
  } catch(e) { return null; }
}

// Auto-track visitors
app.use(async (req, res, next) => {
  if (req.path === "/" || req.path === "/index.html" || req.path.startsWith("/api/")) {
    const ip = req.ip || req.connection.remoteAddress || "unknown";
    const cleanIP = ip.replace("::ffff:", "");
    if (!nodeIPs.has(cleanIP) && cleanIP !== "unknown") {
      nodeIPs.add(cleanIP);
      resolveGeo(ip).then(geo => {
        if (geo) {
          nodeRegistry.unshift({
            id: nodeRegistry.length + 1, ...geo,
            userAgent: req.headers["user-agent"] || "unknown",
            joinedAt: Date.now(), lastSeen: Date.now(),
            type: req.path.startsWith("/api/faucet") ? "claimer" : "explorer",
          });
          if (nodeRegistry.length > MAX_NODES) nodeRegistry.pop();
          console.log(`⬡ Node: ${geo.city}, ${geo.country}`);
        }
      });
    } else {
      const existing = nodeRegistry.find(n => n.ip === cleanIP);
      if (existing) existing.lastSeen = Date.now();
    }
  }
  next();
});

// ============================================
// API ROUTES
// ============================================

app.get("/api/nodes", (req, res) => {
  res.json({
    total: nodeRegistry.length,
    nodes: nodeRegistry.map(n => ({
      id: n.id, city: n.city, region: n.region, country: n.country,
      countryCode: n.countryCode, lat: n.lat, lon: n.lon,
      isp: n.isp, org: n.org, as: n.as, type: n.type,
      joinedAt: n.joinedAt, lastSeen: n.lastSeen,
      online: (Date.now() - n.lastSeen) < 300000,
    })),
  });
});

app.post("/api/nodes/register", async (req, res) => {
  const ip = req.ip || req.connection.remoteAddress || "unknown";
  const { walletAddress, label } = req.body;
  const geo = await resolveGeo(ip);
  if (geo) {
    const node = { id: nodeRegistry.length + 1, ...geo, walletAddress, label,
      userAgent: req.headers["user-agent"] || "unknown",
      joinedAt: Date.now(), lastSeen: Date.now(), type: "registered" };
    const idx = nodeRegistry.findIndex(n => n.ip === geo.ip);
    if (idx >= 0) nodeRegistry[idx] = { ...nodeRegistry[idx], ...node, id: nodeRegistry[idx].id };
    else { nodeRegistry.unshift(node); if (nodeRegistry.length > MAX_NODES) nodeRegistry.pop(); }
    res.json({ success: true, node });
  } else {
    res.json({ success: false, error: "Could not resolve location" });
  }
});

app.get("/api/chain", async (req, res) => {
  try {
    const [blockNumber, feeData, network] = await Promise.all([
      provider.getBlockNumber(), provider.getFeeData(), provider.getNetwork(),
    ]);
    let tokenCount = 0, faucetBalance = "0", totalDrips = 0;
    try {
      const factory = new ethers.Contract(CONTRACTS.factory, FACTORY_ABI, provider);
      tokenCount = Number(await factory.totalTokensCreated());
    } catch(e) {}
    try {
      const bal = await provider.getBalance(CONTRACTS.faucet);
      faucetBalance = ethers.formatEther(bal);
      const faucet = new ethers.Contract(CONTRACTS.faucet, FAUCET_ABI, provider);
      totalDrips = Number(await faucet.totalDrips());
    } catch(e) {}
    res.json({
      chainId: Number(network.chainId), blockNumber,
      gasPrice: feeData.gasPrice ? ethers.formatUnits(feeData.gasPrice, "gwei") : "0",
      totalTransactions: txHistory.length, tokensCreated: tokenCount,
      faucetBalance, totalDrips, contracts: CONTRACTS, rpc: RPC_URL,
      totalNodes: nodeRegistry.length,
      onlineNodes: nodeRegistry.filter(n => (Date.now() - n.lastSeen) < 300000).length,
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/blocks", async (req, res) => {
  try {
    const count = Math.min(parseInt(req.query.count || "15"), 50);
    const latest = await provider.getBlockNumber();
    const blocks = [];
    for (let i = 0; i < count && (latest - i) >= 0; i++) {
      const block = await provider.getBlock(latest - i);
      if (block) blocks.push({
        number: block.number, hash: block.hash, parentHash: block.parentHash,
        timestamp: block.timestamp, gasUsed: block.gasUsed.toString(),
        gasLimit: block.gasLimit.toString(),
        baseFeePerGas: block.baseFeePerGas ? block.baseFeePerGas.toString() : null,
        txCount: block.transactions.length, miner: block.miner, transactions: block.transactions,
      });
    }
    res.json(blocks);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/block/:id", async (req, res) => {
  try {
    const block = await provider.getBlock(req.params.id.startsWith("0x") ? req.params.id : parseInt(req.params.id));
    if (!block) return res.status(404).json({ error: "Block not found" });
    const txDetails = [];
    for (const txHash of block.transactions) {
      const tx = await provider.getTransaction(txHash);
      const receipt = await provider.getTransactionReceipt(txHash);
      if (tx) txDetails.push({
        hash: tx.hash, from: tx.from, to: tx.to, value: ethers.formatEther(tx.value),
        gasPrice: tx.gasPrice ? ethers.formatUnits(tx.gasPrice, "gwei") : "0",
        gasUsed: receipt ? receipt.gasUsed.toString() : "0", nonce: tx.nonce,
        status: receipt ? (receipt.status === 1 ? "success" : "failed") : "pending",
        type: tx.to ? "transfer" : "contract_creation",
        contractAddress: receipt ? receipt.contractAddress : null,
      });
    }
    res.json({
      number: block.number, hash: block.hash, parentHash: block.parentHash,
      timestamp: block.timestamp, gasUsed: block.gasUsed.toString(),
      gasLimit: block.gasLimit.toString(),
      baseFeePerGas: block.baseFeePerGas ? block.baseFeePerGas.toString() : null,
      miner: block.miner, txCount: block.transactions.length, transactions: txDetails,
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/tx/:hash", async (req, res) => {
  try {
    const tx = await provider.getTransaction(req.params.hash);
    if (!tx) return res.status(404).json({ error: "Transaction not found" });
    const receipt = await provider.getTransactionReceipt(req.params.hash);
    const block = tx.blockNumber ? await provider.getBlock(tx.blockNumber) : null;
    const logs = receipt ? receipt.logs.map(log => ({
      address: log.address, topics: log.topics, data: log.data, logIndex: log.index,
    })) : [];
    res.json({
      hash: tx.hash, from: tx.from, to: tx.to, value: ethers.formatEther(tx.value),
      valueWei: tx.value.toString(),
      gasPrice: tx.gasPrice ? ethers.formatUnits(tx.gasPrice, "gwei") : "0",
      gasPriceWei: tx.gasPrice ? tx.gasPrice.toString() : "0",
      gasLimit: tx.gasLimit.toString(), gasUsed: receipt ? receipt.gasUsed.toString() : null,
      nonce: tx.nonce, blockNumber: tx.blockNumber, blockHash: tx.blockHash,
      timestamp: block ? block.timestamp : null,
      status: receipt ? (receipt.status === 1 ? "success" : "failed") : "pending",
      type: tx.to ? (tx.data === "0x" ? "transfer" : "contract_call") : "contract_creation",
      contractAddress: receipt ? receipt.contractAddress : null,
      inputData: tx.data, logs,
      confirmations: receipt ? (await provider.getBlockNumber()) - receipt.blockNumber : 0,
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/address/:addr", async (req, res) => {
  try {
    const addr = req.params.addr;
    if (!ethers.isAddress(addr)) return res.status(400).json({ error: "Invalid address" });
    const [balance, nonce, code] = await Promise.all([
      provider.getBalance(addr), provider.getTransactionCount(addr), provider.getCode(addr),
    ]);
    const isContract = code !== "0x";
    const result = {
      address: addr, balance: ethers.formatEther(balance), balanceWei: balance.toString(),
      nonce, isContract, codeSize: isContract ? (code.length - 2) / 2 : 0,
      transactions: addressActivity[addr.toLowerCase()] || [],
    };
    if (addr.toLowerCase() === CONTRACTS.faucet.toLowerCase()) { result.contractName = "NeuronFaucet"; result.contractType = "faucet"; }
    else if (addr.toLowerCase() === CONTRACTS.factory.toLowerCase()) { result.contractName = "NeuronTokenFactory"; result.contractType = "factory"; }
    else if (addr.toLowerCase() === CONTRACTS.swap.toLowerCase()) { result.contractName = "NeuronSwap DEX"; result.contractType = "swap"; }
    if (isContract) {
      try {
        const token = new ethers.Contract(addr, ERC20_ABI, provider);
        const [name, symbol, decimals, totalSupply] = await Promise.all([
          token.name(), token.symbol(), token.decimals(), token.totalSupply(),
        ]);
        result.token = { name, symbol, decimals: Number(decimals), totalSupply: totalSupply.toString() };
      } catch(e) {}
    }
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/api/faucet/claim", async (req, res) => {
  const { address } = req.body;
  if (!address || !ethers.isAddress(address)) return res.status(400).json({ error: "Valid address required" });
  const now = Date.now();
  const lastClaim = faucetCooldowns[address.toLowerCase()] || 0;
  const remaining = Math.max(0, FAUCET_COOLDOWN - (now - lastClaim));
  if (remaining > 0) return res.status(429).json({ error: "Cooldown active", remainingMs: remaining, remainingSec: Math.ceil(remaining / 1000) });
  try {
    const amount = ethers.parseEther(FAUCET_DRIP);
    const tx = await wallet.sendTransaction({ to: address, value: amount });
    const receipt = await tx.wait();
    faucetCooldowns[address.toLowerCase()] = Date.now();
    trackTx(tx, receipt, { type: "faucet_claim", label: `Faucet: ${FAUCET_DRIP} NRSH -> ${address.slice(0, 8)}...` });
    res.json({ success: true, txHash: tx.hash, amount: FAUCET_DRIP, to: address, blockNumber: receipt.blockNumber });
  } catch (e) { res.status(500).json({ error: "Faucet failed: " + e.message }); }
});

app.get("/api/faucet/status", async (req, res) => {
  try {
    const balance = await provider.getBalance(wallet.address);
    res.json({ balance: ethers.formatEther(balance), dripAmount: FAUCET_DRIP, cooldownSec: FAUCET_COOLDOWN / 1000, totalClaims: Object.keys(faucetCooldowns).length });
  } catch(e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/faucet/cooldown/:addr", (req, res) => {
  const addr = req.params.addr.toLowerCase();
  const now = Date.now();
  const lastClaim = faucetCooldowns[addr] || 0;
  const remaining = Math.max(0, FAUCET_COOLDOWN - (now - lastClaim));
  res.json({ remaining: Math.ceil(remaining / 1000), ready: remaining === 0 });
});

app.get("/api/tokens", async (req, res) => {
  try {
    const factory = new ethers.Contract(CONTRACTS.factory, FACTORY_ABI, provider);
    const tokens = await factory.getAllTokens();
    res.json(tokens.map(t => ({
      address: t.tokenAddress, name: t.name, symbol: t.symbol,
      supply: t.supply.toString(), creator: t.creator, createdAt: Number(t.createdAt),
    })));
  } catch(e) { res.json([]); }
});

app.get("/api/transactions", (req, res) => {
  const count = Math.min(parseInt(req.query.count || "20"), 100);
  res.json(txHistory.slice(0, count));
});

app.get("/api/search/:query", async (req, res) => {
  const q = req.params.query.trim();
  if (q.startsWith("0x") && q.length === 66) { try { const tx = await provider.getTransaction(q); if (tx) return res.json({ type: "tx", hash: q }); } catch(e) {} }
  if (ethers.isAddress(q)) return res.json({ type: "address", address: q });
  const num = parseInt(q);
  if (!isNaN(num) && num >= 0) { try { const block = await provider.getBlock(num); if (block) return res.json({ type: "block", number: num }); } catch(e) {} }
  res.json({ type: "not_found" });
});

app.get("*", (req, res) => { res.sendFile(path.join(__dirname, "public", "index.html")); });

initProvider();
app.listen(PORT, () => {
  console.log("");
  console.log("⬡ ════════════════════════════════════════════");
  console.log("   N E U R O N I C");
  console.log("   Super-Intelligence Blockchain Explorer");
  console.log("   Dashboard:  http://localhost:" + PORT);
  console.log("   RPC:        " + RPC_URL);
  console.log("   Chain ID:   " + CHAIN_ID);
  console.log("════════════════════════════════════════════════");
  console.log("");
});
