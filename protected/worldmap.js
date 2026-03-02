// ══════════════════════════════════════════
// NEURONIC WORLD MAP — Real-time Node Visualization
// WebSocket-powered, canvas-rendered
// ══════════════════════════════════════════

(function(){
var ws = null;
var myNodeId = null;
var nodes = {};
var messages = [];
var flyingMsgs = [];
var canvas, ctx, W, H;
var animId = null;
var isActive = false;

// Map projection (Mercator-ish)
function lngToX(lng) { return ((lng + 180) / 360) * W; }
function latToY(lat) {
  var latR = lat * Math.PI / 180;
  var merc = Math.log(Math.tan(Math.PI / 4 + latR / 2));
  return H / 2 - (merc / (Math.PI * 2)) * H * 0.85;
}

// Draw the map
function drawMap() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = "rgba(200,210,230,.03)";
  ctx.lineWidth = 0.5;
  for (var lon = -180; lon <= 180; lon += 30) {
    var x = lngToX(lon);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (var lat = -60; lat <= 80; lat += 20) {
    var y = latToY(lat);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Simplified continent outlines (dots)
  drawContinents();
}

function drawContinents() {
  var pts = [
    // North America
    [-125,50],[-120,48],[-115,45],[-110,42],[-105,40],[-100,38],[-95,35],[-90,30],[-85,30],[-80,32],[-75,35],[-70,40],[-70,45],[-65,47],[-60,48],[-75,50],[-80,48],[-85,46],[-90,48],[-95,49],[-100,50],[-105,52],[-110,54],[-115,56],[-120,60],[-130,58],[-140,60],[-150,62],[-160,64],[-165,60],
    // South America
    [-80,10],[-75,5],[-70,0],[-70,-5],[-65,-10],[-60,-15],[-55,-15],[-50,-20],[-45,-22],[-40,-20],[-38,-15],[-40,-10],[-45,-5],[-50,0],[-55,5],[-60,8],[-65,10],[-70,12],
    // Europe
    [-10,52],[0,51],[5,48],[10,48],[15,50],[20,52],[25,55],[30,56],[28,50],[25,45],[20,42],[15,40],[10,44],[5,46],[0,48],
    // Africa
    [-15,30],[-5,35],[5,37],[10,35],[15,32],[20,30],[25,30],[30,25],[35,15],[40,10],[42,5],[40,0],[35,-5],[30,-10],[28,-20],[25,-25],[20,-30],[25,-33],[30,-34],[32,-28],[35,-20],[38,-10],[40,0],[-15,10],[-5,5],[0,5],[5,5],[10,5],
    // Asia
    [40,42],[50,40],[55,42],[60,40],[65,38],[70,35],[75,30],[80,28],[85,28],[90,25],[95,22],[100,20],[105,22],[110,25],[115,30],[120,35],[125,38],[130,40],[135,35],[140,38],[145,43],[140,46],[135,50],[130,48],[125,45],[120,42],[110,42],[105,45],[100,50],[95,52],[90,55],[80,55],[70,55],[60,55],[50,52],[45,50],
    // Australia
    [115,-22],[120,-18],[125,-15],[130,-14],[135,-16],[140,-18],[145,-20],[148,-22],[150,-25],[150,-30],[148,-33],[145,-35],[140,-36],[135,-35],[130,-32],[125,-30],[120,-28],[118,-25],[115,-25]
  ];
  ctx.fillStyle = "rgba(200,210,230,.04)";
  for (var i = 0; i < pts.length; i++) {
    var x = lngToX(pts[i][0]);
    var y = latToY(pts[i][1]);
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Draw nodes
function drawNodes(time) {
  var nodeList = Object.values(nodes);

  // Neural connections between nearby nodes
  ctx.lineWidth = 0.5;
  for (var i = 0; i < nodeList.length; i++) {
    for (var j = i + 1; j < nodeList.length; j++) {
      var n1 = nodeList[i], n2 = nodeList[j];
      var x1 = lngToX(n1.lng), y1 = latToY(n1.lat);
      var x2 = lngToX(n2.lng), y2 = latToY(n2.lat);
      var dist = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
      if (dist < 300) {
        var alpha = (1 - dist / 300) * 0.12;
        ctx.strokeStyle = "rgba(200,210,230," + alpha + ")";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        // Curved connection
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - dist * 0.15;
        ctx.quadraticCurveTo(mx, my, x2, y2);
        ctx.stroke();

        // Traveling pulse along connection
        var t = ((time / 2000) + i * 0.3) % 1;
        var px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
        var py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
        ctx.fillStyle = "rgba(200,210,230," + (alpha * 3) + ")";
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Draw each node
  for (var k = 0; k < nodeList.length; k++) {
    var n = nodeList[k];
    var x = lngToX(n.lng);
    var y = latToY(n.lat);
    var isMe = n.id === myNodeId;
    var pulse = Math.sin(time / 800 + k) * 0.3 + 0.7;

    // Outer glow
    var grad = ctx.createRadialGradient(x, y, 0, x, y, isMe ? 24 : 16);
    grad.addColorStop(0, isMe ? "rgba(255,255,255,.12)" : "rgba(200,210,230,.08)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, isMe ? 24 : 16, 0, Math.PI * 2);
    ctx.fill();

    // Inner dot
    var r = isMe ? 4 : 2.5;
    ctx.fillStyle = isMe ? "rgba(255,255,255," + (0.7 + pulse * 0.3) + ")" : "rgba(200,210,230," + (0.4 + pulse * 0.3) + ")";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Ripple for my node
    if (isMe) {
      var ripple = ((time / 1500) % 1);
      ctx.strokeStyle = "rgba(255,255,255," + (0.3 * (1 - ripple)) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 4 + ripple * 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Label for recent joins (fade out after 10s)
    var age = Date.now() - (n.joinedAt || 0);
    if (age < 10000 || isMe) {
      var labelAlpha = isMe ? 0.6 : Math.max(0, 1 - age / 10000) * 0.5;
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(200,210,230," + labelAlpha + ")";
      ctx.textAlign = "center";
      ctx.fillText((n.city || n.id) + (isMe ? " (YOU)" : ""), x, y - 12);
    }
  }
}

// Flying messages
function spawnFlyingMessage(text, lat, lng) {
  var x = lngToX(lng);
  var y = latToY(lat);
  flyingMsgs.push({
    text: text,
    x: x,
    y: y,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -0.2 - Math.random() * 0.3,
    alpha: 1,
    born: Date.now(),
    life: 8000 + Math.random() * 4000
  });
}

function drawFlyingMessages(time) {
  var now = Date.now();
  ctx.font = "10px 'JetBrains Mono', monospace";
  ctx.textAlign = "left";

  for (var i = flyingMsgs.length - 1; i >= 0; i--) {
    var m = flyingMsgs[i];
    var age = now - m.born;
    if (age > m.life) { flyingMsgs.splice(i, 1); continue; }

    m.x += m.vx;
    m.y += m.vy;
    var fadeIn = Math.min(age / 500, 1);
    var fadeOut = Math.max(0, 1 - (age - m.life + 2000) / 2000);
    m.alpha = fadeIn * fadeOut * 0.5;

    // Message background
    var tw = ctx.measureText(m.text).width;
    ctx.fillStyle = "rgba(10,10,16," + (m.alpha * 0.8) + ")";
    ctx.fillRect(m.x - 4, m.y - 10, tw + 8, 14);
    ctx.strokeStyle = "rgba(200,210,230," + (m.alpha * 0.2) + ")";
    ctx.lineWidth = 0.5;
    ctx.strokeRect(m.x - 4, m.y - 10, tw + 8, 14);

    // Text
    ctx.fillStyle = "rgba(200,210,230," + m.alpha + ")";
    ctx.fillText(m.text, m.x, m.y);
  }
}

// Main render loop
function render() {
  if (!isActive) return;
  var time = Date.now();

  // Resize canvas
  var rect = canvas.parentElement.getBoundingClientRect();
  if (canvas.width !== rect.width * 2 || canvas.height !== rect.height * 2) {
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    ctx.scale(2, 2);
    W = rect.width;
    H = rect.height;
  }

  drawMap();
  drawNodes(time);
  drawFlyingMessages(time);

  animId = requestAnimationFrame(render);
}

// WebSocket connection
function connectWS() {
  var proto = location.protocol === "https:" ? "wss:" : "ws:";
  var url = proto + "//" + location.host + "/ws/worldmap";
  ws = new WebSocket(url);

  ws.onopen = function() {
    document.getElementById("wmStatus").style.background = "#4ade80";
    document.getElementById("wmStatus").style.boxShadow = "0 0 6px #4ade80";
    // Ping every 20s
    setInterval(function() {
      if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: "ping" }));
    }, 20000);
  };

  ws.onmessage = function(e) {
    var data = JSON.parse(e.data);

    if (data.type === "init") {
      myNodeId = data.nodeId;
      nodes = {};
      (data.nodes || []).forEach(function(n) { nodes[n.id] = n; });
      document.getElementById("wmNodeCount").textContent = Object.keys(nodes).length;
      document.getElementById("wmMyNode").textContent = myNodeId;
      var myNode = nodes[myNodeId];
      if (myNode) document.getElementById("wmMyGeo").textContent = (myNode.city || "?") + ", " + (myNode.country || "??");
      document.getElementById("wmSolReward").textContent = data.sol + " SOL";
      document.getElementById("wmNrshReward").textContent = data.nrsh + " NRSH";
      // Spawn initial messages
      (data.messages || []).slice(-5).forEach(function(m) {
        spawnFlyingMessage(m.text, m.lat || 0, m.lng || 0);
      });
    }

    if (data.type === "node_join") {
      nodes[data.node.id] = data.node;
      document.getElementById("wmNodeCount").textContent = Object.keys(nodes).length;
    }

    if (data.type === "node_leave") {
      delete nodes[data.nodeId];
      document.getElementById("wmNodeCount").textContent = Object.keys(nodes).length;
    }

    if (data.type === "node_message") {
      spawnFlyingMessage(data.text, data.lat || 0, data.lng || 0);
    }

    if (data.type === "reward_tick") {
      document.getElementById("wmSolReward").textContent = data.sol + " SOL";
      document.getElementById("wmNrshReward").textContent = data.nrsh + " NRSH";
    }
  };

  ws.onclose = function() {
    document.getElementById("wmStatus").style.background = "#cc3333";
    document.getElementById("wmStatus").style.boxShadow = "0 0 6px #cc3333";
    setTimeout(connectWS, 3000);
  };

  ws.onerror = function() { ws.close(); };
}

// Start/stop on tab change
function startWorldMap() {
  if (isActive) return;
  isActive = true;
  canvas = document.getElementById("wmCanvas");
  ctx = canvas.getContext("2d");
  W = canvas.parentElement.clientWidth;
  H = canvas.parentElement.clientHeight;
  canvas.width = W * 2;
  canvas.height = H * 2;
  ctx.scale(2, 2);
  render();
  if (!ws || ws.readyState > 1) connectWS();
}

function stopWorldMap() {
  isActive = false;
  if (animId) { cancelAnimationFrame(animId); animId = null; }
}

// Hook into nav system
var origNav = window._wmNavHooked ? null : nav;
if (!window._wmNavHooked) {
  window._wmNavHooked = true;
  var _origNav = nav;
  nav = function(p) {
    _origNav(p);
    if (p === "worldmap") startWorldMap();
    else stopWorldMap();
  };
}

// Also hook the nav button click for worldmap
var wmBtn = document.querySelector('.nb[data-p="worldmap"]');
if (wmBtn) {
  wmBtn.addEventListener("click", function() {
    setTimeout(startWorldMap, 50);
  });
}

})();
