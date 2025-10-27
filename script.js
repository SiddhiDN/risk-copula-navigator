const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// World scale and physics
const SCALE_PX_PER_M = 50; // 1 meter = 50 pixels
const GRAVITY_M_S2 = 9.81;
const GRAVITY = GRAVITY_M_S2 * SCALE_PX_PER_M; // pixels per second^2

const groundHeightPx = 60;

const player = {
  width: 40,
  height: 60,
  x: 120,
  y: 0,
  vx: 0,
  vy: 0,
  onGround: false,
};

function resetPlayer() {
  player.x = 120;
  const groundY = canvas.height - groundHeightPx - player.height;
  player.y = groundY;
  player.vy = 0;
  player.onGround = true;
}

resetPlayer();

let lastTs = performance.now();

function update(dt) {
  // Apply gravity
  player.vy += GRAVITY * dt;
  player.y += player.vy * dt;

  // Ground collision
  const groundTopY = canvas.height - groundHeightPx - player.height;
  if (player.y >= groundTopY) {
    player.y = groundTopY;
    player.vy = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Ground
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, canvas.height - groundHeightPx, canvas.width, groundHeightPx);

  // Player
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function loop(ts) {
  const dt = Math.min((ts - lastTs) / 1000, 0.033);
  lastTs = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

// Controls
const jumpSpeedMetersPerSecond = 6; // ~1.8m apex
const jumpSpeedPx = jumpSpeedMetersPerSecond * SCALE_PX_PER_M;

function jump() {
  if (player.onGround) {
    player.vy = -jumpSpeedPx;
    player.onGround = false;
  }
}

function up10m() {
  // Instantly move the player up by 10 meters (clamped to top)
  const deltaPx = 10 * SCALE_PX_PER_M;
  player.y = Math.max(0, player.y - deltaPx);
}

// Buttons
const jumpBtn = document.getElementById('jumpBtn');
const up10Btn = document.getElementById('up10Btn');
const resetBtn = document.getElementById('resetBtn');

jumpBtn.addEventListener('click', jump);
up10Btn.addEventListener('click', up10m);
resetBtn.addEventListener('click', resetPlayer);

// Keyboard
addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    jump();
  }
  if (e.code === 'KeyU') {
    up10m();
  }
});

// HUD readout (height above ground in meters)
const yMetersEl = document.getElementById('yMeters');
function updateReadout() {
  const groundTopPx = canvas.height - groundHeightPx - player.height;
  const heightAboveGroundPx = groundTopPx - player.y;
  const heightMeters = heightAboveGroundPx / SCALE_PX_PER_M;
  yMetersEl.textContent = heightMeters.toFixed(2);
  requestAnimationFrame(updateReadout);
}
updateReadout();