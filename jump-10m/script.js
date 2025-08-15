"use strict";

// Configuration
const PIXELS_PER_METER = 20; // 1 meter = 20 pixels
const GRAVITY_M_S2 = 9.81;   // gravity in meters per second squared
const GRAVITY_PX_S2 = GRAVITY_M_S2 * PIXELS_PER_METER; // gravity in pixels per second squared
const TARGET_JUMP_METERS = 10; // jump height target in meters

// Canvas setup
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// World setup
const groundHeightPx = 60; // thickness of ground rendering
const groundY = canvas.height - groundHeightPx; // y coordinate of the top of the ground

// Player state
const player = {
  width: 40,
  height: 60,
  x: 120,
  y: groundY - 60, // start standing on ground
  vy: 0 // vertical velocity in px/s (positive is downward)
};

function isOnGround() {
  return player.y >= groundY - player.height - 0.0001; // small epsilon
}

function requestJumpToMeters(meters) {
  if (!isOnGround()) return; // only jump if on the ground
  // Compute initial velocity needed to reach 'meters' high against gravity
  // v = sqrt(2 * g * h). Compute in m/s, then convert to px/s
  const initialVelocityMS = Math.sqrt(2 * GRAVITY_M_S2 * meters);
  player.vy = -initialVelocityMS * PIXELS_PER_METER; // negative goes up
}

// Time stepping
let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.033); // seconds, clamp to ~30 FPS max step
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(gameLoop);
}

function update(dt) {
  // Apply gravity
  player.vy += GRAVITY_PX_S2 * dt;
  player.y += player.vy * dt;

  // Ground collision
  if (player.y > groundY - player.height) {
    player.y = groundY - player.height;
    player.vy = 0;
  }

  // HUD readouts
  const heightAboveGroundPx = (groundY - player.height) - player.y;
  const heightMeters = Math.max(0, heightAboveGroundPx / PIXELS_PER_METER);
  document.getElementById("heightReadout").textContent = `Height: ${heightMeters.toFixed(2)} m`;
  const velocityMS = player.vy / PIXELS_PER_METER;
  document.getElementById("velocityReadout").textContent = `Velocity: ${velocityMS.toFixed(2)} m/s`;
}

function draw() {
  // Clear
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Sky background
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#0b1530");
  gradient.addColorStop(1, "#0b1220");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ground
  ctx.fillStyle = "#19333e";
  ctx.fillRect(0, groundY, canvas.width, groundHeightPx);
  ctx.strokeStyle = "#214b5a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(canvas.width, groundY);
  ctx.stroke();

  // Player (simple rounded rect)
  drawRoundedRect(ctx, player.x, player.y, player.width, player.height, 8, "#4cc9f0");

  // Marker showing 10 m apex relative to ground
  const tenMetersPx = TARGET_JUMP_METERS * PIXELS_PER_METER;
  const apexY = (groundY - player.height) - tenMetersPx;
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(0, apexY);
  ctx.lineTo(canvas.width, apexY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "12px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto";
  ctx.fillText("Target apex (10 m)", 10, Math.max(12, apexY - 6));
}

function drawRoundedRect(context, x, y, width, height, radius, color) {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
  context.fill();
}

// Controls
const jumpButton = document.getElementById("jumpButton");
jumpButton.addEventListener("click", () => requestJumpToMeters(TARGET_JUMP_METERS));

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    requestJumpToMeters(TARGET_JUMP_METERS);
  }
});

// Start the loop
requestAnimationFrame((t) => {
  lastTime = t;
  requestAnimationFrame(gameLoop);
});