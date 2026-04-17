const http = require('http');
const PORT = 3000;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CYBER SNAKE</title>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: #020010;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 32px;
    height: 100vh;
    font-family: 'Orbitron', 'Segoe UI', sans-serif;
    color: #00f5ff;
    overflow: hidden;
  }
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(0,245,255,0.03) 40px, rgba(0,245,255,0.03) 41px),
      repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(0,245,255,0.03) 40px, rgba(0,245,255,0.03) 41px);
    pointer-events: none;
    z-index: 0;
  }
  #header {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
  }
  h1 {
    font-size: 32px;
    font-weight: 900;
    letter-spacing: 6px;
    color: #00f5ff;
    text-shadow: 0 0 10px #00f5ff, 0 0 30px #00f5ff, 0 0 60px #0050ff;
  }
  #speed-controls { display: flex; gap: 6px; }
  .speed-btn {
    padding: 6px 16px;
    border: 1px solid #00f5ff;
    background: transparent;
    color: #00f5ff;
    font-family: 'Orbitron', sans-serif;
    font-size: 11px;
    letter-spacing: 1px;
    cursor: pointer;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    transition: all 0.15s;
  }
  .speed-btn:hover { background: rgba(0,245,255,0.15); box-shadow: 0 0 10px rgba(0,245,255,0.4); }
  .speed-btn.active { background: #00f5ff; color: #020010; box-shadow: 0 0 14px #00f5ff; }
  #score {
    margin-bottom: 10px;
    font-size: 16px;
    letter-spacing: 3px;
    color: #ff00c8;
    text-shadow: 0 0 8px #ff00c8;
    position: relative;
    z-index: 1;
  }
  #canvas-wrap {
    position: relative;
    z-index: 1;
  }
  #canvas-wrap::before, #canvas-wrap::after {
    content: '';
    position: absolute;
    inset: -3px;
    border: 1px solid #00f5ff;
    box-shadow: 0 0 12px #00f5ff, inset 0 0 12px rgba(0,245,255,0.05);
    pointer-events: none;
  }
  #canvas-wrap::after {
    inset: -6px;
    border-color: rgba(0,245,255,0.3);
    box-shadow: 0 0 30px rgba(0,245,255,0.2);
  }
  canvas { display: block; background: #020010; }
  #message {
    margin-top: 14px;
    font-size: 13px;
    letter-spacing: 2px;
    height: 20px;
    color: #ff00c8;
    text-shadow: 0 0 8px #ff00c8;
    position: relative;
    z-index: 1;
  }
  #main-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  #info-panel {
    position: relative;
    z-index: 1;
    width: 190px;
    border: 1px solid rgba(0,245,255,0.35);
    box-shadow: 0 0 16px rgba(0,245,255,0.12), inset 0 0 12px rgba(0,245,255,0.04);
    padding: 18px 16px;
    background: rgba(0,0,20,0.7);
  }
  #info-panel h2 {
    font-size: 12px;
    letter-spacing: 3px;
    color: #00f5ff;
    text-shadow: 0 0 8px #00f5ff;
    margin-bottom: 16px;
    text-align: center;
    border-bottom: 1px solid rgba(0,245,255,0.25);
    padding-bottom: 10px;
  }
  .info-section { margin-bottom: 16px; }
  .info-section-title {
    font-size: 10px;
    letter-spacing: 2px;
    color: #ff00c8;
    text-shadow: 0 0 6px #ff00c8;
    margin-bottom: 8px;
  }
  .info-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 7px;
  }
  .info-key {
    font-size: 10px;
    color: #020010;
    background: #00f5ff;
    padding: 1px 5px;
    letter-spacing: 0;
    white-space: nowrap;
    flex-shrink: 0;
    line-height: 1.6;
  }
  .info-desc {
    font-size: 10px;
    color: rgba(0,245,255,0.7);
    letter-spacing: 0.5px;
    line-height: 1.6;
  }
  .info-item {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 7px;
  }
  .info-icon { width: 14px; height: 14px; flex-shrink: 0; }
  .icon-food {
    width: 14px; height: 14px;
    background: #ff00c8;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
    box-shadow: 0 0 6px #ff00c8;
  }
  .icon-super {
    width: 14px; height: 14px;
    background: #ffe600;
    clip-path: polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);
    box-shadow: 0 0 6px #ffe600;
  }
  .icon-snake {
    width: 14px; height: 10px;
    background: #00f5ff;
    box-shadow: 0 0 6px #00f5ff;
  }
</style>
</head>
<body>
<div id="main-col">
  <div id="header">
    <h1>貪食蛇</h1>
    <div id="speed-controls">
      <button class="speed-btn" data-speed="200" onclick="setSpeed(this)">慢速</button>
      <button class="speed-btn active" data-speed="120" onclick="setSpeed(this)">中速</button>
      <button class="speed-btn" data-speed="70" onclick="setSpeed(this)">快速</button>
    </div>
  </div>
  <div id="score">分數：0</div>
  <div id="canvas-wrap"><canvas id="game" width="400" height="400"></canvas></div>
  <div id="message">按方向鍵開始遊戲</div>
</div>
<div id="info-panel">
  <h2>操作說明</h2>
  <div class="info-section">
    <div class="info-section-title">// 控制</div>
    <div class="info-row"><span class="info-key">↑↓←→</span><span class="info-desc">移動方向</span></div>
    <div class="info-row"><span class="info-key">空白鍵</span><span class="info-desc">暫停 / 繼續</span></div>
  </div>
  <div class="info-section">
    <div class="info-section-title">// 速度</div>
    <div class="info-row"><span class="info-key">慢速</span><span class="info-desc">輕鬆模式</span></div>
    <div class="info-row"><span class="info-key">中速</span><span class="info-desc">標準模式</span></div>
    <div class="info-row"><span class="info-key">快速</span><span class="info-desc">挑戰模式</span></div>
  </div>
  <div class="info-section">
    <div class="info-section-title">// 道具</div>
    <div class="info-item"><div class="icon-food"></div><span class="info-desc">一般食物<br>+1 分，長一格</span></div>
    <div class="info-item"><div class="icon-super"></div><span class="info-desc">超級食物<br>+3 分，長兩格<br>限時出現</span></div>
  </div>
  <div class="info-section">
    <div class="info-section-title">// 規則</div>
    <div class="info-item"><div class="icon-snake"></div><span class="info-desc">撞到自己即失敗</span></div>
    <div class="info-row" style="margin-top:4px"><span class="info-desc" style="color:rgba(0,245,255,0.5)">穿越邊界可從對側重新進入</span></div>
  </div>
</div>
<script>
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const messageEl = document.getElementById('message');

const GRID = 20;
const TILE = canvas.width / GRID;

let snake, direction, nextDirection, foods, superfood, score, running, gameOver;
let speed = 120;
let gameInterval = null;
let paused = false;
let superfoodTimer = null;

const SUPERFOOD_INTERVAL = 10000; // 每10秒嘗試生成一次
const SUPERFOOD_DURATION = 8000;  // 出現後8秒消失

function setSpeed(btn) {
  speed = parseInt(btn.dataset.speed);
  document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (running && !gameOver && gameInterval) {
    clearInterval(gameInterval);
    gameInterval = setInterval(update, speed);
  }
}

function init() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  nextDirection = { x: 0, y: 0 };
  score = 0;
  running = false;
  gameOver = false;
  paused = false;
  scoreEl.textContent = '分數：0';
  messageEl.textContent = '按方向鍵開始遊戲';
  foods = [];
  superfood = null;
  if (superfoodTimer) { clearTimeout(superfoodTimer); superfoodTimer = null; }
  placeFood();
  placeFood();
  draw();
}

function randomEmptyPos() {
  let pos;
  while (true) {
    pos = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID)
    };
    const onSnake = snake.some(s => s.x === pos.x && s.y === pos.y);
    const onFood = foods.some(f => f.x === pos.x && f.y === pos.y);
    const onSuper = superfood && superfood.x === pos.x && superfood.y === pos.y;
    if (!onSnake && !onFood && !onSuper) break;
  }
  return pos;
}

function placeFood() {
  foods.push(randomEmptyPos());
}

function scheduleSuperfood() {
  superfoodTimer = setTimeout(() => {
    if (!running || gameOver) return;
    superfood = randomEmptyPos();
    draw();
    // 8秒後消失
    superfoodTimer = setTimeout(() => {
      superfood = null;
      draw();
      scheduleSuperfood();
    }, SUPERFOOD_DURATION);
  }, SUPERFOOD_INTERVAL);
}

function draw() {
  // Background
  ctx.fillStyle = '#020010';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Cyber grid
  ctx.strokeStyle = 'rgba(0,245,255,0.07)';
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= GRID; i++) {
    ctx.beginPath(); ctx.moveTo(i * TILE, 0); ctx.lineTo(i * TILE, canvas.height); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * TILE); ctx.lineTo(canvas.width, i * TILE); ctx.stroke();
  }
  ctx.lineWidth = 1;

  // Draw foods (magenta glowing diamonds)
  foods.forEach(food => {
    const cx = food.x * TILE + TILE / 2;
    const cy = food.y * TILE + TILE / 2;
    const r = TILE / 2 - 2;
    ctx.save();
    ctx.shadowColor = '#ff00c8';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#ff00c8';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Draw superfood (星形，金色霓虹)
  if (superfood) {
    const cx = superfood.x * TILE + TILE / 2;
    const cy = superfood.y * TILE + TILE / 2;
    const spikes = 5, outerR = TILE / 2 - 1, innerR = TILE / 4;
    ctx.save();
    ctx.shadowColor = '#ffe600';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#ffe600';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI / spikes) - Math.PI / 2;
      i === 0 ? ctx.moveTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle))
              : ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Draw snake (cyan neon segments)
  snake.forEach((seg, i) => {
    const x = seg.x * TILE + 1, y = seg.y * TILE + 1;
    const w = TILE - 2, h = TILE - 2;
    ctx.save();
    if (i === 0) {
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#00f5ff';
    } else {
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 6;
      const alpha = Math.max(0.35, 1 - i / snake.length);
      ctx.fillStyle = \`rgba(0,180,220,\${alpha})\`;
    }
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(0,245,255,0.6)';
    ctx.lineWidth = 0.5;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  });

  // Overlay panels
  const overlayFont = "bold 30px 'Orbitron', sans-serif";
  const subFont = "13px 'Orbitron', sans-serif";

  if (gameOver) {
    ctx.fillStyle = 'rgba(2,0,16,0.75)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.shadowColor = '#ff00c8'; ctx.shadowBlur = 20;
    ctx.fillStyle = '#ff00c8';
    ctx.font = overlayFont;
    ctx.textAlign = 'center';
    ctx.fillText('系統損毀', canvas.width / 2, canvas.height / 2 - 14);
    ctx.restore();
    ctx.fillStyle = '#00f5ff';
    ctx.font = subFont;
    ctx.textAlign = 'center';
    ctx.fillText('[ 按方向鍵重新啟動 ]', canvas.width / 2, canvas.height / 2 + 20);
  }

  if (paused && !gameOver) {
    ctx.fillStyle = 'rgba(2,0,16,0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.shadowColor = '#00f5ff'; ctx.shadowBlur = 20;
    ctx.fillStyle = '#00f5ff';
    ctx.font = overlayFont;
    ctx.textAlign = 'center';
    ctx.fillText('// 暫停中 //', canvas.width / 2, canvas.height / 2 - 14);
    ctx.restore();
    ctx.fillStyle = '#ff00c8';
    ctx.font = subFont;
    ctx.textAlign = 'center';
    ctx.fillText('[ 按空白鍵繼續 ]', canvas.width / 2, canvas.height / 2 + 20);
  }
}

function update() {
  if (!running || gameOver || paused) return;

  direction = { ...nextDirection };
  const head = {
    x: (snake[0].x + direction.x + GRID) % GRID,
    y: (snake[0].y + direction.y + GRID) % GRID
  };

  // Self collision
  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    gameOver = true;
    messageEl.textContent = '遊戲結束！';
    draw();
    return;
  }

  snake.unshift(head);

  const eatenIndex = foods.findIndex(f => f.x === head.x && f.y === head.y);
  if (eatenIndex !== -1) {
    score++;
    scoreEl.textContent = '分數：' + score;
    foods.splice(eatenIndex, 1);
    placeFood();
  } else if (superfood && head.x === superfood.x && head.y === superfood.y) {
    score += 3;
    scoreEl.textContent = '分數：' + score;
    superfood = null;
    if (superfoodTimer) { clearTimeout(superfoodTimer); }
    // 長兩格：unshift head 已 +1、不 pop 再 +1，額外 push 一次共 +2
    const tail = snake[snake.length - 1];
    snake.push({ ...tail });
    scheduleSuperfood();
  } else {
    snake.pop();
  }

  draw();
}

document.addEventListener('keydown', (e) => {
  if (e.key === ' ') {
    e.preventDefault();
    if (running && !gameOver) {
      paused = !paused;
      messageEl.textContent = paused ? '已暫停' : '';
      draw();
    }
    return;
  }

  const keys = { ArrowUp: [0,-1], ArrowDown: [0,1], ArrowLeft: [-1,0], ArrowRight: [1,0] };
  const dir = keys[e.key];
  if (!dir) return;
  e.preventDefault();
  if (paused) return;

  if (gameOver) {
    if (gameInterval) { clearInterval(gameInterval); gameInterval = null; }
    init();
  }

  // Prevent reversing
  if (running && direction.x === -dir[0] && direction.y === -dir[1]) return;

  nextDirection = { x: dir[0], y: dir[1] };

  if (!running) {
    running = true;
    messageEl.textContent = '';
    gameInterval = setInterval(update, speed);
    scheduleSuperfood();
  }
});

init();
</script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log('Snake Game running at http://localhost:' + PORT);
});
