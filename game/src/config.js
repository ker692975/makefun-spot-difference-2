export const CONFIG = {
  canvas: { width: 1280, height: 720 },
  panel: {
    left: { x: 40, y: 80, width: 580, height: 580 },
    right: { x: 660, y: 80, width: 580, height: 580 },
    gap: 40,
    borderRadius: 8,
  },
  colors: {
    bg: '#1a1816',
    panelBg: '#0d0c0a',
    panelBorder: '#2a2622',
    text: '#e8dcc8',
    textDim: '#988870',
    accent: '#d4b884',
    accentDark: '#b89864',
    marker: '#ffd860',
    markerInner: '#fff8d0',
    wrongMark: '#c84030',
    crosshair: '#d4b884',
    loupeBorder: '#d4b884',
    loupeBg: 'rgba(13,12,10,0.95)',
    strikeEmpty: '#3a3530',
    strikeBorder: '#5a5045',
    strikeFilled: '#c84030',
    strikeFilledBorder: '#a03020',
    bannerBg: 'rgba(212,184,132,0.95)',
    bannerText: '#1a1816',
    overlayBg: 'rgba(0,0,0,0.85)',
    winTitle: '#f5e6c8',
    winText: '#c8b898',
    statLabel: '#988870',
    statValue: '#f5e6c8',
    btnPrimary: '#d4b884',
    btnPrimaryHover: '#e8c894',
    btnBg: '#2a2622',
    btnHover: '#3a3530',
    btnText: '#e8dcc8',
    tabBg: '#2a2622',
    tabHover: '#3a3530',
    tabActive: '#d4b884',
    tabText: '#b8a890',
    tabActiveText: '#1a1816',
  },
  timing: {
    markerPulseMs: 1200,
    wrongRippleMs: 400,
    hintPulseMs: 1500,
    sceneBannerMs: 2500,
    crosshairMoveMs: 80,
    maxHintsPerScene: 3,
    maxStrikesPerScene: 3,
    strikePenaltySeconds: 30,
  },
  scenes: [
    { id: 'bakery', name: 'Bakery Morning', diffs: 7 },
    { id: 'platform', name: 'Train Platform', diffs: 7 },
    { id: 'picnic', name: 'Lakeside Picnic', diffs: 7 },
    { id: 'bookshop', name: 'Bookshop Corner', diffs: 7 },
  ],
};

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function dist2(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return dx * dx + dy * dy;
}

export function pointInCircle(px, py, cx, cy, r) {
  return dist2(px, py, cx, cy) <= r * r;
}