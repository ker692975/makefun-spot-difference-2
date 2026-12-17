import { CONFIG } from './config.js';

export function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function drawPanelBg(ctx, panel) {
  ctx.save();
  drawRoundedRect(ctx, panel.x, panel.y, panel.width, panel.height, CONFIG.panel.borderRadius);
  ctx.fillStyle = CONFIG.colors.panelBg;
  ctx.fill();
  ctx.strokeStyle = CONFIG.colors.panelBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.clip();
  ctx.restore();
}

export function drawSkyGradient(ctx, panel, variant, sceneId) {
  const g = ctx.createLinearGradient(panel.x, panel.y, panel.x, panel.y + panel.height);
  if (sceneId === 'bakery') {
    g.addColorStop(0, '#3a3540');
    g.addColorStop(0.4, '#4a4048');
    g.addColorStop(1, '#2a2530');
  } else if (sceneId === 'platform') {
    g.addColorStop(0, '#2a303a');
    g.addColorStop(0.5, '#303840');
    g.addColorStop(1, '#1a1e24');
  } else if (sceneId === 'picnic') {
    g.addColorStop(0, '#2a3a30');
    g.addColorStop(0.4, '#3a4a38');
    g.addColorStop(1, '#1a2a18');
  } else {
    g.addColorStop(0, '#302a20');
    g.addColorStop(0.5, '#3a3024');
    g.addColorStop(1, '#201a14');
  }
  ctx.fillStyle = g;
  ctx.fillRect(panel.x, panel.y, panel.width, panel.height);
}

export function drawGround(ctx, panel, yRatio, color) {
  const gy = panel.y + panel.height * yRatio;
  const g = ctx.createLinearGradient(panel.x, gy, panel.x, panel.y + panel.height);
  g.addColorStop(0, color);
  g.addColorStop(1, '#0a0908');
  ctx.fillStyle = g;
  ctx.fillRect(panel.x, gy, panel.width, panel.y + panel.height - gy);
}

export function drawRect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function drawCircle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function drawStrokeCircle(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function drawEllipse(ctx, x, y, rx, ry, fill, rotation) {
  if (rotation === undefined) rotation = 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function drawPath(ctx, points, fill, close) {
  if (close === undefined) close = true;
  if (points.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function drawLine(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function drawMarkerRing(ctx, x, y, radius, progress) {
  const pulse = 1 + Math.sin(progress * Math.PI * 2) * 0.15;
  const r = radius * pulse;
  ctx.save();
  ctx.shadowColor = CONFIG.colors.marker;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = CONFIG.colors.marker;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r - 2, 0, Math.PI * 2);
  ctx.strokeStyle = CONFIG.colors.markerInner;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

export function drawWrongRipple(ctx, x, y, progress) {
  const maxR = 40;
  const r = maxR * progress;
  const alpha = 1 - progress;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = CONFIG.colors.wrongMark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - r * 0.7, y - r * 0.7);
  ctx.lineTo(x + r * 0.7, y + r * 0.7);
  ctx.moveTo(x + r * 0.7, y - r * 0.7);
  ctx.lineTo(x - r * 0.7, y + r * 0.7);
  ctx.strokeStyle = CONFIG.colors.wrongMark;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export function drawHintPulse(ctx, x, y, radius, progress) {
  const r = radius + (40 - radius) * progress;
  const alpha = 1 - progress;
  ctx.save();
  ctx.globalAlpha = alpha * 0.8;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = CONFIG.colors.accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

export function drawLoupe(ctx, x, y, radius, sourceCanvas, panel, zoom) {
  if (zoom === undefined) zoom = 2.5;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(
    sourceCanvas,
    panel.x, panel.y, panel.width, panel.height,
    x - radius * zoom, y - radius * zoom, radius * 2 * zoom, radius * 2 * zoom
  );
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = CONFIG.colors.loupeBorder;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius - 1.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function drawCrosshair(ctx, x, y, size) {
  ctx.save();
  ctx.strokeStyle = CONFIG.colors.crosshair;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 4]);
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x - size * 0.5, y);
  ctx.lineTo(x + size * 0.5, y);
  ctx.moveTo(x, y - size * 0.5);
  ctx.lineTo(x, y + size * 0.5);
  ctx.stroke();
  ctx.restore();
}

export function drawText(ctx, text, x, y, font, fill, align, baseline) {
  if (align === undefined) align = 'left';
  if (baseline === undefined) baseline = 'alphabetic';
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(text, x, y);
}

export function mulberry32(seed) {
  let t = seed >>> 0;
  return function() {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRandom(seed) {
  return mulberry32(seed);
}