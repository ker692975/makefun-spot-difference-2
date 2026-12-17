import { CONFIG } from './config.js';
import { SCENES } from './scenes.js';

export function createInitialState() {
  return {
    currentSceneIndex: 0,
    found: new Set(),
    strikes: 0,
    hintsUsed: 0,
    hintTargets: [],
    startTime: Date.now(),
    pausedTime: 0,
    isPaused: false,
    sceneComplete: false,
    gameComplete: false,
    crosshairPos: { x: 0, y: 0 },
    crosshairVisible: false,
    loupeActive: false,
    loupePos: { x: 0, y: 0 },
    muted: false,
    markerAnimations: new Map(),
    wrongRipples: [],
    hintPulses: [],
    sceneBannerTimer: 0,
    totalStrikes: 0,
    totalHintsUsed: 0,
    sceneStartTimes: [Date.now(), 0, 0, 0],
    sceneCompletionTimes: [0, 0, 0, 0],
  };
}

export function getCurrentScene(state) {
  return SCENES[state.currentSceneIndex];
}

export function getCurrentSceneDiffs(state) {
  return getCurrentScene(state).diffs;
}

export function isDifferenceFound(state, index) {
  return state.found.has(index);
}

export function getFoundCount(state) {
  return state.found.size;
}

export function getRemainingCount(state) {
  return getCurrentSceneDiffs(state).length - state.found.size;
}

export function checkDifferenceHit(state, x, y, panel) {
  const diffs = getCurrentSceneDiffs(state);
  const panelInfo = CONFIG.panel[panel];

  for (let i = 0; i < diffs.length; i++) {
    if (state.found.has(i)) continue;
    const diff = diffs[i];
    const dx = panel === 'left' ? diff.cx : diff.cx + CONFIG.panel.gap + CONFIG.panel.left.width;
    const dy = diff.cy;
    if (dx >= panelInfo.x && dx <= panelInfo.x + panelInfo.width &&
        dy >= panelInfo.y && dy <= panelInfo.y + panelInfo.height) {
      const relX = x - dx;
      const relY = y - dy;
      if (relX * relX + relY * relY <= diff.radius * diff.radius) {
        return i;
      }
    }
  }
  return null;
}

export function markDifferenceFound(state, index) {
  state.found.add(index);
  state.markerAnimations.set(index, performance.now());
  if (state.found.size === getCurrentSceneDiffs(state).length) {
    completeScene(state);
  }
}

export function addStrike(state) {
  state.strikes++;
  state.totalStrikes++;
  state.wrongRipples.push({ x: state.loupePos.x, y: state.loupePos.y, start: performance.now() });
}

export function useHint(state) {
  if (state.hintsUsed >= CONFIG.timing.maxHintsPerScene) return null;
  const diffs = getCurrentSceneDiffs(state);
  const unfound = diffs.map((_, i) => i).filter(i => !state.found.has(i));
  if (unfound.length === 0) return null;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsUsed++;
  state.totalHintsUsed++;
  state.hintTargets.push(target);
  state.hintPulses.push({
    x: diffs[target].cx + (state.loupePos.x > CONFIG.panel.left.x + CONFIG.panel.left.width / 2 ? CONFIG.panel.gap + CONFIG.panel.left.width : 0),
    y: diffs[target].cy,
    start: performance.now(),
    diffIndex: target
  });
  return target;
}

export function completeScene(state) {
  state.sceneComplete = true;
  state.sceneCompletionTimes[state.currentSceneIndex] = Date.now() - state.sceneStartTimes[state.currentSceneIndex];
  state.sceneBannerTimer = performance.now();
  if (state.currentSceneIndex === SCENES.length - 1) {
    state.gameComplete = true;
  }
}

export function nextScene(state) {
  if (state.currentSceneIndex < SCENES.length - 1) {
    state.currentSceneIndex++;
    state.found.clear();
    state.strikes = 0;
    state.hintsUsed = 0;
    state.hintTargets = [];
    state.sceneComplete = false;
    state.sceneStartTimes[state.currentSceneIndex] = Date.now();
    state.crosshairPos = { x: CONFIG.panel.left.x + CONFIG.panel.left.width / 2, y: CONFIG.panel.left.y + CONFIG.panel.left.height / 2 };
  }
}

export function resetGame(state) {
  Object.assign(state, createInitialState());
  state.sceneStartTimes[0] = Date.now();
}

export function getElapsedTime(state) {
  if (state.isPaused) return state.pausedTime;
  return Date.now() - state.startTime - state.pausedTime;
}

export function getSceneElapsedTime(state) {
  const start = state.sceneStartTimes[state.currentSceneIndex];
  if (state.sceneComplete) return state.sceneCompletionTimes[state.currentSceneIndex];
  return Date.now() - start;
}

export function formatTime(ms) {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function applyShotState(state, shot) {
  if (shot === 'win') {
    for (let i = 0; i < SCENES.length; i++) {
      const diffs = SCENES[i].diffs;
      for (let j = 0; j < diffs.length; j++) {
        state.found.add(j);
      }
      state.sceneCompletionTimes[i] = (i + 1) * 45000;
      state.sceneComplete = true;
    }
    state.currentSceneIndex = SCENES.length - 1;
    state.gameComplete = true;
    state.startTime = Date.now() - 180000;
  } else if (shot.startsWith('scene')) {
    const idx = parseInt(shot.replace('scene', ''), 10) - 1;
    if (idx >= 0 && idx < SCENES.length) {
      state.currentSceneIndex = idx;
      const diffs = SCENES[idx].diffs;
      if (shot.includes('bakery') || idx === 0) {
        for (let j = 0; j < 3; j++) state.found.add(j);
      } else if (shot.includes('platform') || idx === 1) {
        for (let j = 0; j < 2; j++) state.found.add(j);
      } else if (shot.includes('picnic') || idx === 2) {
        for (let j = 0; j < 5; j++) state.found.add(j);
      }
    }
  }
}