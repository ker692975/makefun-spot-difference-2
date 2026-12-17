import { CONFIG } from './config.js';
import { getCurrentSceneDiffs, checkDifferenceHit, markDifferenceFound, addStrike, useHint, nextScene, resetGame, getCurrentScene } from './state.js';
import { playChime, playThud, playHintPulse, playClick, playSceneComplete, setMuted, isMuted } from './sound.js';

export function setupInput(canvas, state, onRender, elements) {
  let lastCrosshairMove = 0;
  const crosshairStep = 20;

  function getCanvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function getPanelAtPoint(x, y) {
    const left = CONFIG.panel.left;
    const right = CONFIG.panel.right;
    if (x >= left.x && x <= left.x + left.width && y >= left.y && y <= left.y + left.height) return 'left';
    if (x >= right.x && x <= right.x + right.width && y >= right.y && y <= right.y + right.height) return 'right';
    return null;
  }

  canvas.addEventListener('click', (e) => {
    if (state.gameComplete) return;
    const pt = getCanvasPoint(e);
    const panel = getPanelAtPoint(pt.x, pt.y);
    if (!panel) return;

    const diffIndex = checkDifferenceHit(state, pt.x, pt.y, panel);
    if (diffIndex !== null) {
      markDifferenceFound(state, diffIndex);
      playChime(state.found.size);
      onRender();
    } else {
      state.loupePos = pt;
      addStrike(state);
      playThud();
      if (state.strikes >= CONFIG.timing.maxStrikesPerScene) {
        state.startTime += CONFIG.timing.strikePenaltySeconds * 1000;
      }
      onRender();
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    if (state.loupeActive) {
      const pt = getCanvasPoint(e);
      state.loupePos = pt;
      onRender();
    }
  });

  canvas.addEventListener('touchmove', (e) => {
    if (state.loupeActive) {
      e.preventDefault();
      const pt = getCanvasPoint(e);
      state.loupePos = pt;
      onRender();
    }
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (state.gameComplete) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        resetGame(state);
        onRender();
      }
      return;
    }

    if (e.key === 'h' || e.key === 'H') {
      e.preventDefault();
      const target = useHint(state);
      if (target !== null) playHintPulse();
      onRender();
      return;
    }

    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleLoupe();
      return;
    }

    if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      toggleMute();
      return;
    }

    const now = performance.now();
    if (now - lastCrosshairMove < CONFIG.timing.crosshairMoveMs) return;

    let moved = false;
    switch (e.key) {
      case 'ArrowUp':
        state.crosshairPos.y = Math.max(CONFIG.panel.left.y, state.crosshairPos.y - crosshairStep);
        moved = true;
        break;
      case 'ArrowDown':
        state.crosshairPos.y = Math.min(CONFIG.panel.left.y + CONFIG.panel.left.height, state.crosshairPos.y + crosshairStep);
        moved = true;
        break;
      case 'ArrowLeft':
        state.crosshairPos.x = Math.max(CONFIG.panel.left.x, state.crosshairPos.x - crosshairStep);
        moved = true;
        break;
      case 'ArrowRight':
        state.crosshairPos.x = Math.min(CONFIG.panel.left.x + CONFIG.panel.left.width, state.crosshairPos.x + crosshairStep);
        moved = true;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        const panel = getPanelAtPoint(state.crosshairPos.x, state.crosshairPos.y);
        if (panel) {
          const diffIndex = checkDifferenceHit(state, state.crosshairPos.x, state.crosshairPos.y, panel);
          if (diffIndex !== null) {
            markDifferenceFound(state, diffIndex);
            playChime(state.found.size);
          } else {
            addStrike(state);
            playThud();
            if (state.strikes >= CONFIG.timing.maxStrikesPerScene) {
              state.startTime += CONFIG.timing.strikePenaltySeconds * 1000;
            }
          }
        }
        onRender();
        return;
    }

    if (moved) {
      lastCrosshairMove = now;
      state.crosshairVisible = true;
      state.loupePos = { ...state.crosshairPos };
      onRender();
    }

    if (e.key >= '1' && e.key <= '4') {
      const idx = parseInt(e.key, 10) - 1;
      if (idx !== state.currentSceneIndex && idx < getCurrentScene(state).diffs.length) {
        state.currentSceneIndex = idx;
        state.found.clear();
        state.strikes = 0;
        state.hintsUsed = 0;
        state.hintTargets = [];
        state.sceneComplete = false;
        state.crosshairPos = { x: CONFIG.panel.left.x + CONFIG.panel.left.width / 2, y: CONFIG.panel.left.y + CONFIG.panel.left.height / 2 };
        onRender();
      }
    }
  });

  function toggleLoupe() {
    state.loupeActive = !state.loupeActive;
    elements.loupeBtn.classList.toggle('active', state.loupeActive);
    if (state.loupeActive) {
      state.loupePos = { ...state.crosshairPos };
    }
    onRender();
  }

  function toggleMute() {
    const newMuted = !isMuted();
    setMuted(newMuted);
    elements.muteBtn.textContent = newMuted ? '🔇' : '🔊';
    elements.muteBtn.classList.toggle('muted', newMuted);
    playClick();
  }

  elements.hintBtn.addEventListener('click', () => {
    const target = useHint(state);
    if (target !== null) playHintPulse();
    onRender();
  });

  elements.loupeBtn.addEventListener('click', toggleLoupe);

  elements.muteBtn.addEventListener('click', toggleMute);

  elements.sceneTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-scene]');
    if (tab) {
      const idx = parseInt(tab.getAttribute('data-scene'), 10);
      if (idx !== state.currentSceneIndex) {
        state.currentSceneIndex = idx;
        state.found.clear();
        state.strikes = 0;
        state.hintsUsed = 0;
        state.hintTargets = [];
        state.sceneComplete = false;
        state.crosshairPos = { x: CONFIG.panel.left.x + CONFIG.panel.left.width / 2, y: CONFIG.panel.left.y + CONFIG.panel.left.height / 2 };
        onRender();
      }
    }
  });

  elements.playAgainBtn.addEventListener('click', () => {
    resetGame(state);
    onRender();
  });

  state.crosshairPos = { x: CONFIG.panel.left.x + CONFIG.panel.left.width / 2, y: CONFIG.panel.left.y + CONFIG.panel.left.height / 2 };
}