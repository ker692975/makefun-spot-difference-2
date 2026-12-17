import { SCENES } from './scenes.js';
import { createInitialState, markDifferenceFound } from './state.js';

export function applyShotParameter(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;

  const initialState = createInitialState();
  Object.assign(state, initialState);

  if (shot === 'win') {
    state.startTime = Date.now() - 180000;
    for (let i = 0; i < SCENES.length; i++) {
      const diffs = SCENES[i].diffs;
      for (let j = 0; j < diffs.length; j++) {
        state.found.add(j);
      }
      state.sceneCompletionTimes[i] = (i + 1) * 45000;
      state.sceneStartTimes[i] = Date.now() - state.sceneCompletionTimes[i];
    }
    state.currentSceneIndex = SCENES.length - 1;
    state.gameComplete = true;
    state.sceneComplete = true;
    return;
  }

  if (shot.startsWith('scene')) {
    const match = shot.match(/scene(\d+)(?:-(\d+))?/);
    if (match) {
      const sceneIdx = parseInt(match[1], 10) - 1;
      const foundCount = match[2] ? parseInt(match[2], 10) : 0;
      if (sceneIdx >= 0 && sceneIdx < SCENES.length) {
        state.currentSceneIndex = sceneIdx;
        state.sceneStartTimes[sceneIdx] = Date.now() - 60000;
        const diffs = SCENES[sceneIdx].diffs;
        for (let j = 0; j < Math.min(foundCount, diffs.length); j++) {
          markDifferenceFound(state, j);
        }
        if (foundCount >= diffs.length) {
          state.sceneComplete = true;
          state.sceneCompletionTimes[sceneIdx] = 60000;
        }
      }
    }
  }
}

export function getShotUrls() {
  return [
    '?shot=scene1-3',
    '?shot=scene2-2',
    '?shot=scene3-5',
    '?shot=win'
  ];
}