import { CONFIG } from './config.js';
import { createInitialState, getCurrentScene, getCurrentSceneDiffs, getFoundCount, getRemainingCount, getElapsedTime, formatTime, completeScene } from './state.js';
import { SCENES } from './scenes.js';
import { drawPanelBg, drawMarkerRing, drawWrongRipple, drawHintPulse, drawLoupe, drawCrosshair, drawText } from './paint.js';
import { setupInput } from './input.js';
import { applyShotParameter, getShotUrls } from './shots.js';
import { playSceneComplete, playWinFanfare } from './sound.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const sceneTitle = document.getElementById('scene-title');
const counter = document.getElementById('counter');
const timerEl = document.getElementById('timer');
const strikesEl = document.getElementById('strikes');
const hintBtn = document.getElementById('hint-btn');
const loupeBtn = document.getElementById('loupe-btn');
const muteBtn = document.getElementById('mute-btn');
const sceneTabs = document.getElementById('scene-tabs');
const sceneBanner = document.getElementById('scene-banner');
const winOverlay = document.getElementById('win-overlay');
const statTime = document.getElementById('stat-time');
const statStrikes = document.getElementById('stat-strikes');
const statHints = document.getElementById('stat-hints');
const playAgainBtn = document.getElementById('play-again');

const state = createInitialState();
applyShotParameter(state);

let lastFrameTime = 0;
let sceneCompletePlayed = false;
let winPlayed = false;
let particles = [];

function spawnParticles(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const speed = 50 + Math.random() * 100;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color,
      size: 3 + Math.random() * 4
    });
  }
}

function updateParticles(dt) {
  particles = particles.filter(p => {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 200 * dt;
    p.life -= dt * 2;
    p.size *= 0.98;
    return p.life > 0 && p.size > 0.5;
  });
}

function drawParticles() {
  particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function render() {
  const now = performance.now();
  const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = CONFIG.colors.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const scene = getCurrentScene(state);
  const diffs = getCurrentSceneDiffs(state);

  drawPanelBg(ctx, CONFIG.panel.left);
  drawPanelBg(ctx, CONFIG.panel.right);

  ctx.save();
  ctx.beginPath();
  const left = CONFIG.panel.left;
  ctx.rect(left.x, left.y, left.width, left.height);
  ctx.clip();
  scene.paint(ctx, CONFIG.panel.left, 0, 12345 + state.currentSceneIndex * 1000);
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  const right = CONFIG.panel.right;
  ctx.rect(right.x, right.y, right.width, right.height);
  ctx.clip();
  scene.paint(ctx, CONFIG.panel.right, 1, 12345 + state.currentSceneIndex * 1000);
  ctx.restore();

  diffs.forEach((diff, i) => {
    if (state.found.has(i)) {
      let animStart = state.markerAnimations.get(i) || now;
      const progress = Math.min(1, (now - animStart) / 600);
      const pulseProgress = ((now - animStart) % CONFIG.timing.markerPulseMs) / CONFIG.timing.markerPulseMs;
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const radius = diff.radius * (0.5 + 0.5 * easeProgress);
      drawMarkerRing(ctx, CONFIG.panel.left.x + diff.cx, CONFIG.panel.left.y + diff.cy, radius, pulseProgress);
      drawMarkerRing(ctx, CONFIG.panel.right.x + diff.cx, CONFIG.panel.right.y + diff.cy, radius, pulseProgress);
      if (progress === 1 && Math.random() < 0.02) {
        spawnParticles(
          CONFIG.panel.left.x + diff.cx,
          CONFIG.panel.left.y + diff.cy,
          CONFIG.colors.marker,
          3
        );
      }
    }
  });

  state.wrongRipples = state.wrongRipples.filter(ripple => {
    const progress = Math.min(1, (now - ripple.start) / CONFIG.timing.wrongRippleMs);
    drawWrongRipple(ctx, ripple.x, ripple.y, progress);
    return progress < 1;
  });

  state.hintPulses = state.hintPulses.filter(pulse => {
    const progress = Math.min(1, (now - pulse.start) / CONFIG.timing.hintPulseMs);
    const diff = diffs[pulse.diffIndex];
    if (diff) {
      drawHintPulse(ctx, CONFIG.panel.left.x + diff.cx, CONFIG.panel.left.y + diff.cy, diff.radius, progress);
      drawHintPulse(ctx, CONFIG.panel.right.x + diff.cx, CONFIG.panel.right.y + diff.cy, diff.radius, progress);
    }
    return progress < 1;
  });

  if (state.loupeActive) {
    drawLoupe(ctx, state.loupePos.x, state.loupePos.y, 80, canvas, CONFIG.panel.left);
    drawLoupe(ctx, state.loupePos.x, state.loupePos.y, 80, canvas, CONFIG.panel.right);
  }

  if (state.crosshairVisible && !state.loupeActive) {
    drawCrosshair(ctx, state.crosshairPos.x, state.crosshairPos.y, 16);
  }

  updateParticles(dt);
  drawParticles();

  updateHUD();
  updateSceneTabs();
  updateOverlays(now);
}

function updateHUD() {
  const scene = getCurrentScene(state);
  sceneTitle.textContent = scene.name;
  const found = getFoundCount(state);
  const remaining = getRemainingCount(state);
  counter.textContent = `Found ${found} / 7 · ${remaining} remaining`;

  const elapsed = getElapsedTime(state);
  timerEl.textContent = formatTime(elapsed);

  const strikes = state.strikes;
  strikesEl.querySelectorAll('.strike').forEach((el, i) => {
    el.classList.toggle('filled', i < strikes);
  });

  hintBtn.classList.toggle('limited', state.hintsUsed >= CONFIG.timing.maxHintsPerScene);
  hintBtn.title = `Hint (H) - ${CONFIG.timing.maxHintsPerScene - state.hintsUsed} left`;
  loupeBtn.classList.toggle('active', state.loupeActive);
}

function updateSceneTabs() {
  sceneTabs.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const btn = document.createElement('button');
    btn.className = 'tab';
    btn.setAttribute('data-scene', i.toString());
    btn.textContent = scene.name;
    if (i === state.currentSceneIndex) btn.classList.add('active');
    if (i < state.currentSceneIndex || (i === state.currentSceneIndex && state.sceneComplete)) btn.classList.add('complete');
    sceneTabs.appendChild(btn);
  });
}

function updateOverlays(now) {
  if (state.sceneComplete && !state.gameComplete) {
    const elapsed = now - state.sceneBannerTimer;
    if (elapsed < CONFIG.timing.sceneBannerMs) {
      sceneBanner.classList.add('visible');
      if (!sceneCompletePlayed) {
        playSceneComplete();
        sceneCompletePlayed = true;
        const scene = getCurrentScene(state);
        spawnParticles(canvas.width / 2, 100, CONFIG.colors.accent, 20);
      }
    } else {
      sceneBanner.classList.remove('visible');
    }
  } else {
    sceneBanner.classList.remove('visible');
    sceneCompletePlayed = false;
  }

  if (state.gameComplete) {
    winOverlay.classList.add('visible');
    const totalTime = getElapsedTime(state);
    statTime.textContent = formatTime(totalTime);
    statStrikes.textContent = state.totalStrikes.toString();
    statHints.textContent = state.totalHintsUsed.toString();
    if (!winPlayed) {
      playWinFanfare();
      winPlayed = true;
      for (let i = 0; i < 5; i++) {
        setTimeout(() => spawnParticles(
          canvas.width / 2 + (Math.random() - 0.5) * 200,
          150 + Math.random() * 100,
          CONFIG.colors.accent,
          15
        ), i * 200);
      }
    }
  } else {
    winOverlay.classList.remove('visible');
    winPlayed = false;
  }
}

function animate(time) {
  render();
  requestAnimationFrame(animate);
}

function init() {
  canvas.width = CONFIG.canvas.width;
  canvas.height = CONFIG.canvas.height;

  setupInput(canvas, state, render, {
    hintBtn,
    loupeBtn,
    muteBtn,
    sceneTabs,
    playAgainBtn,
  });

  requestAnimationFrame(animate);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export { getShotUrls };