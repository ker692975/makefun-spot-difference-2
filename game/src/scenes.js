import { CONFIG } from './config.js';
import {
  drawRoundedRect, drawSkyGradient, drawGround, drawRect, drawCircle, drawEllipse,
  drawPath, drawLine, drawStrokeCircle, mulberry32
} from './paint.js';



function drawBakery(ctx, panel, variant, seed) {
  const rand = mulberry32(seed);
  const px = panel.x, py = panel.y, pw = panel.width, ph = panel.height;

  drawSkyGradient(ctx, panel, variant, 'bakery');
  drawGround(ctx, panel, 0.68, '#2a2420');

  ctx.fillStyle = '#1a1816';
  ctx.fillRect(px, py + ph * 0.68, pw, ph * 0.32);

  const bx = px + 40, by = py + 60, bw = pw - 80, bh = ph * 0.55;
  ctx.fillStyle = '#3a3028';
  drawRoundedRect(ctx, bx, by, bw, bh, 6);
  ctx.fill();

  const winColor = variant === 0 ? '#fff8d0' : '#ffe8a0';
  for (let wx = 0; wx < 3; wx++) {
    for (let wy = 0; wy < 2; wy++) {
      const x = bx + 30 + wx * 140;
      const y = by + 30 + wy * 100;
      ctx.fillStyle = '#1a1510';
      drawRoundedRect(ctx, x, y, 100, 80, 4);
      ctx.fill();
      ctx.fillStyle = winColor;
      drawRoundedRect(ctx, x + 8, y + 8, 84, 64, 2);
      ctx.fill();
      ctx.strokeStyle = '#2a2520';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 50, y + 8);
      ctx.lineTo(x + 50, y + 72);
      ctx.moveTo(x + 8, y + 40);
      ctx.lineTo(x + 92, y + 40);
      ctx.stroke();
      if (wy === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        drawRect(ctx, x + 8, y + 8, 84, 20);
      }
    }
  }

  const awningColor = variant === 0 ? '#c84030' : '#b83828';
  ctx.fillStyle = awningColor;
  ctx.beginPath();
  ctx.moveTo(bx - 10, by + 20);
  ctx.quadraticCurveTo(bx + bw / 2, by - 30, bx + bw + 10, by + 20);
  ctx.lineTo(bx + bw + 10, by + 50);
  ctx.quadraticCurveTo(bx + bw / 2, by + 10, bx - 10, by + 50);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#a03020';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const x = bx - 10 + (bw + 20) * i / 7;
    ctx.beginPath();
    ctx.moveTo(x, by + 20);
    ctx.lineTo(x, by + 50);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.beginPath();
  ctx.moveTo(bx - 10, by + 20);
  ctx.quadraticCurveTo(bx + bw / 2, by - 30, bx + bw + 10, by + 20);
  ctx.lineTo(bx + bw + 10, by + 30);
  ctx.quadraticCurveTo(bx + bw / 2, by - 10, bx - 10, by + 30);
  ctx.closePath();
  ctx.fill();

  const signColor = variant === 0 ? '#f5e6c8' : '#e8d4b0';
  ctx.fillStyle = '#2a2018';
  drawRoundedRect(ctx, bx + bw / 2 - 70, by - 50, 140, 40, 8);
  ctx.fill();
  ctx.fillStyle = signColor;
  ctx.font = 'bold 24px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BAKERY', bx + bw / 2, by - 30);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1;
  ctx.strokeText('BAKERY', bx + bw / 2, by - 30);

  const shelfY = by + bh - 20;
  for (let i = 0; i < 5; i++) {
    const x = bx + 25 + i * 110;
    ctx.fillStyle = '#2a221a';
    drawRect(ctx, x, shelfY, 90, 12);
    ctx.fillStyle = '#1a1510';
    drawRect(ctx, x, shelfY - 2, 90, 4);
    const breadCount = variant === 0 ? 3 : 2;
    for (let b = 0; b < breadCount; b++) {
      const bx_ = x + 10 + b * 25;
      const colors = ['#c89040', '#b88038', '#d8a050'];
      ctx.fillStyle = colors[b % colors.length];
      drawEllipse(ctx, bx_, shelfY - 20, 14, 18);
      ctx.strokeStyle = '#885020';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx_ - 6, shelfY - 24);
      ctx.lineTo(bx_ + 6, shelfY - 16);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      drawEllipse(ctx, bx_ - 3, shelfY - 25, 5, 3);
    }
  }

  const bikeX = px + pw - 80;
  const bikeY = py + ph - 60;
  ctx.strokeStyle = '#4a4038';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bikeX, bikeY);
  ctx.lineTo(bikeX - 30, bikeY - 25);
  ctx.lineTo(bikeX - 10, bikeY - 25);
  ctx.lineTo(bikeX + 10, bikeY);
  ctx.moveTo(bikeX - 10, bikeY - 25);
  ctx.lineTo(bikeX - 10, bikeY - 40);
  ctx.stroke();
  const wheelColor = variant === 0 ? '#2a2520' : '#3a3028';
  ctx.strokeStyle = wheelColor;
  ctx.lineWidth = 4;
  drawStrokeCircle(ctx, bikeX - 30, bikeY, 22, wheelColor, 4);
  drawStrokeCircle(ctx, bikeX + 10, bikeY, 22, wheelColor, 4);
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3;
    ctx.beginPath();
    ctx.moveTo(bikeX - 30, bikeY);
    ctx.lineTo(bikeX - 30 + Math.cos(ang) * 22, bikeY + Math.sin(ang) * 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bikeX + 10, bikeY);
    ctx.lineTo(bikeX + 10 + Math.cos(ang) * 22, bikeY + Math.sin(ang) * 22);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2a1a';
  drawEllipse(ctx, bikeX - 10, bikeY - 30, 12, 4);
  ctx.fillStyle = '#2a1a10';
  drawEllipse(ctx, bikeX - 18, bikeY - 15, 4, 4);
  drawEllipse(ctx, bikeX + 2, bikeY - 15, 4, 4);

  const catX = bx + 180;
  const catY = by + 50;
  const catColor = variant === 0 ? '#5a5048' : '#6a5850';
  ctx.fillStyle = catColor;
  drawEllipse(ctx, catX, catY, 20, 12);
  drawCircle(ctx, catX + 22, catY - 8, 10);
  drawPath(ctx, [[catX + 16, catY - 18], [catX + 20, catY - 30], [catX + 24, catY - 18]], catColor);
  drawPath(ctx, [[catX + 24, catY - 18], [catX + 28, catY - 30], [catX + 32, catY - 18]], catColor);
  ctx.fillStyle = '#e8c8a8';
  drawCircle(ctx, catX + 26, catY - 10, 2);
  drawCircle(ctx, catX + 30, catY - 10, 2);
  ctx.strokeStyle = catColor;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(catX - 20, catY);
  ctx.quadraticCurveTo(catX - 35, catY - 10, catX - 40, catY);
  ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  drawEllipse(ctx, catX - 2, catY + 8, 18, 4);

  const signX = bx + bw / 2;
  const signY = by - 80;
  ctx.strokeStyle = '#4a4038';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(signX, py + 10);
  ctx.lineTo(signX, signY);
  ctx.stroke();
  ctx.fillStyle = '#3a3028';
  drawCircle(ctx, signX, signY, 8);
  const hsignColor = variant === 0 ? '#d4b884' : '#c8a874';
  ctx.fillStyle = hsignColor;
  drawRoundedRect(ctx, signX - 50, signY - 20, 100, 30, 6);
  ctx.fill();
  ctx.fillStyle = '#1a1510';
  ctx.font = '14px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FRESH DAILY', signX, signY - 5);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1;
  ctx.strokeText('FRESH DAILY', signX, signY - 5);
}

function drawPlatform(ctx, panel, variant, seed) {
  const rand = mulberry32(seed);
  const px = panel.x, py = panel.y, pw = panel.width, ph = panel.height;

  drawSkyGradient(ctx, panel, variant, 'platform');
  drawGround(ctx, panel, 0.62, '#1a1a1e');

  const platY = py + ph * 0.62;
  ctx.fillStyle = '#2a2a2e';
  ctx.fillRect(px, platY, pw, ph * 0.38);
  ctx.fillStyle = '#3a3a3e';
  ctx.fillRect(px, platY, pw, 8);
  ctx.fillStyle = '#d4b840';
  ctx.fillRect(px + 20, platY + 12, pw - 40, 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    const x = px + 20 + i * (pw - 40) / 9;
    ctx.beginPath();
    ctx.moveTo(x, platY + 16);
    ctx.lineTo(x, py + ph);
    ctx.stroke();
  }

  const trainX = px + 60;
  const trainY = platY - 60;
  const trainColor = variant === 0 ? '#2a3a4a' : '#2a3a5a';
  ctx.fillStyle = trainColor;
  drawRoundedRect(ctx, trainX, trainY, 200, 50, 6);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  drawRoundedRect(ctx, trainX, trainY, 200, 15, 6);
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    const wx = trainX + 15 + i * 45;
    ctx.fillStyle = variant === 0 ? '#88ccee' : '#88bbee';
    drawRoundedRect(ctx, wx, trainY + 8, 30, 30, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    drawRoundedRect(ctx, wx + 3, trainY + 11, 24, 10, 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#1a1a1c';
  ctx.lineWidth = 4;
  drawStrokeCircle(ctx, trainX + 30, trainY + 50, 18, '#1a1a1c', 4);
  drawStrokeCircle(ctx, trainX + 170, trainY + 50, 18, '#1a1a1c', 4);
  ctx.fillStyle = '#1a1a1c';
  drawCircle(ctx, trainX + 30, trainY + 50, 8);
  drawCircle(ctx, trainX + 170, trainY + 50, 8);
  ctx.fillStyle = 'rgba(100,100,110,0.4)';
  for (let i = 0; i < 3; i++) {
    const sx = trainX - 10 + i * 5;
    const sy = trainY - 10 - i * 15;
    drawCircle(ctx, sx, sy, 8 + i * 4);
  }
  ctx.fillStyle = '#d4b840';
  drawCircle(ctx, trainX - 20, trainY + 15, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  drawCircle(ctx, trainX - 22, trainY + 13, 3);

  const clockX = px + pw - 100;
  const clockY = py + 60;
  ctx.fillStyle = '#2a2a2e';
  drawRoundedRect(ctx, clockX - 30, clockY, 60, 180, 4);
  ctx.fill();
  ctx.strokeStyle = '#3a3a3e';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, clockX - 30, clockY, 60, 180, 4);
  ctx.stroke();
  const faceColor = variant === 0 ? '#f5f0e0' : '#e8e0d0';
  ctx.fillStyle = faceColor;
  drawCircle(ctx, clockX, clockY + 50, 28);
  ctx.strokeStyle = '#3a3a3e';
  ctx.lineWidth = 2;
  drawStrokeCircle(ctx, clockX, clockY + 50, 28, '#3a3a3e', 2);
  ctx.fillStyle = '#1a1a1a';
  for (let n = 1; n <= 12; n++) {
    const ang = (n - 3) * Math.PI / 6;
    const nx = clockX + Math.cos(ang) * 22;
    const ny = clockY + 50 + Math.sin(ang) * 22;
    ctx.font = 'bold 10px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.toString(), nx, ny);
  }
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(clockX, clockY + 50);
  ctx.lineTo(clockX - 18, clockY + 50);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(clockX, clockY + 50);
  ctx.lineTo(clockX, clockY + 32);
  ctx.stroke();
  ctx.fillStyle = '#1a1a1a';
  drawCircle(ctx, clockX, clockY + 50, 4);

  for (let i = 0; i < 3; i++) {
    const bx = px + 80 + i * 160;
    const by = platY + 40;
    ctx.fillStyle = '#3a3530';
    drawRoundedRect(ctx, bx, by, 100, 16, 4);
    ctx.fill();
    drawRoundedRect(ctx, bx + 10, by - 30, 80, 30, 4);
    ctx.fill();
    ctx.fillStyle = '#2a2a2e';
    drawRect(ctx, bx + 15, by, 8, 40);
    drawRect(ctx, bx + 77, by, 8, 40);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    drawRect(ctx, bx + 10, by - 30, 80, 8);
  }
  if (variant === 1) {
    ctx.fillStyle = '#2a2a2e';
    drawRoundedRect(ctx, px + 240 + 10, platY + 40 - 30, 80, 30, 4);
    ctx.fill();
  }

  const caseColor1 = variant === 0 ? '#8a5a3a' : '#7a4a2a';
  const caseColor2 = '#5a4a3a';
  for (let i = 0; i < 2; i++) {
    const cx = px + 120 + i * 200;
    const cy = platY + 80;
    ctx.fillStyle = i === 0 ? caseColor1 : caseColor2;
    drawRoundedRect(ctx, cx, cy, 45, 30, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    drawRect(ctx, cx, cy, 45, 6);
    ctx.strokeStyle = '#3a3028';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 22, cy - 10);
    ctx.quadraticCurveTo(cx + 22, cy - 20, cx + 22, cy - 10);
    ctx.stroke();
    ctx.strokeStyle = '#2a2520';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 5);
    ctx.lineTo(cx + 45, cy + 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy + 25);
    ctx.lineTo(cx + 45, cy + 25);
    ctx.stroke();
    ctx.fillStyle = '#d4b884';
    drawRect(ctx, cx + 15, cy + 8, 15, 14);
  }

  const lampX = px + pw - 140;
  const lampY = platY - 100;
  ctx.strokeStyle = '#3a3a3e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lampX, platY);
  ctx.lineTo(lampX, lampY);
  ctx.stroke();
  ctx.fillStyle = '#2a2a2e';
  drawRect(ctx, lampX - 4, platY - 10, 8, 10);
  const lampColor = variant === 0 ? '#c84030' : '#40c830';
  ctx.fillStyle = lampColor;
  drawCircle(ctx, lampX, lampY, 14);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  drawCircle(ctx, lampX - 3, lampY - 3, 4);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1;
  drawStrokeCircle(ctx, lampX, lampY, 14, 'rgba(0,0,0,0.3)', 1);

  const pigeonCount = variant === 0 ? 4 : 3;
  for (let i = 0; i < pigeonCount; i++) {
    const px_ = px + 100 + i * 80 + rand() * 20;
    const py_ = py + 100 + rand() * 40;
    ctx.fillStyle = '#6a6a70';
    ctx.save();
    ctx.translate(px_, py_);
    ctx.rotate((rand() - 0.5) * 0.5);
    drawEllipse(ctx, 0, 0, 12, 6);
    drawCircle(ctx, 14, -2, 5);
    drawPath(ctx, [[-10, 2], [-18, -2], [-10, 0]], '#6a6a70');
    ctx.fillStyle = '#8a8a90';
    drawEllipse(ctx, 2, -1, 6, 3);
    ctx.restore();
  }
}

function drawPicnic(ctx, panel, variant, seed) {
  const rand = mulberry32(seed);
  const px = panel.x, py = panel.y, pw = panel.width, ph = panel.height;

  drawSkyGradient(ctx, panel, variant, 'picnic');
  drawGround(ctx, panel, 0.55, '#2a3a28');

  const lakeY = py + ph * 0.55;
  const lakeG = ctx.createLinearGradient(px, lakeY, px, py + ph);
  lakeG.addColorStop(0, '#2a3a4a');
  lakeG.addColorStop(1, '#1a2a3a');
  ctx.fillStyle = lakeG;
  ctx.fillRect(px, lakeY, pw, py + ph - lakeY);
  ctx.strokeStyle = 'rgba(100,180,200,0.15)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    const y = lakeY + 20 + i * 40;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px + pw, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 20; i++) {
    const x = px + rand() * pw;
    const y = lakeY + rand() * (py + ph - lakeY);
    drawCircle(ctx, x, y, 1 + rand() * 2);
  }

  ctx.fillStyle = '#2a4a20';
  ctx.fillRect(px, lakeY - 10, pw, 20);
  ctx.strokeStyle = '#3a5a28';
  ctx.lineWidth = 1;
  for (let i = 0; i < 50; i++) {
    const gx = px + rand() * pw;
    const gy = lakeY - 5 + rand() * 15;
    const h = 8 + rand() * 12;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (rand() - 0.5) * 4, gy - h);
    ctx.stroke();
  }

  const blanketX = px + 80;
  const blanketY = lakeY - 140;
  const blanketColors = ['#c84030', '#d4b840', '#40a840', '#4078c8'];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const colorIdx = variant === 0 ? (r + c) % 4 : (r + c + 1) % 4;
      ctx.fillStyle = blanketColors[colorIdx];
      drawRect(ctx, blanketX + c * 35, blanketY + r * 35, 35, 35);
    }
  }
  ctx.strokeStyle = '#1a2a18';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, blanketX - 2, blanketY - 2, 144, 144, 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.1)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(blanketX, blanketY + i * 35);
    ctx.lineTo(blanketX + 140, blanketY + i * 35);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(blanketX + i * 35, blanketY);
    ctx.lineTo(blanketX + i * 35, blanketY + 140);
    ctx.stroke();
  }

  const basketX = blanketX + 150;
  const basketY = blanketY + 80;
  ctx.fillStyle = '#5a4a2a';
  ctx.beginPath();
  ctx.moveTo(basketX, basketY);
  ctx.lineTo(basketX + 50, basketY);
  ctx.lineTo(basketX + 60, basketY + 40);
  ctx.lineTo(basketX - 10, basketY + 40);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a3a1a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#4a3a1a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(basketX + 5, basketY);
  ctx.quadraticCurveTo(basketX + 25, basketY - 30, basketX + 45, basketY);
  ctx.stroke();
  ctx.fillStyle = '#3a2a1a';
  drawRect(ctx, basketX + 23, basketY - 2, 4, 6);
  const appleColor = variant === 0 ? '#c83020' : '#30c830';
  ctx.fillStyle = appleColor;
  drawCircle(ctx, basketX + 15, basketY - 5, 10);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  drawCircle(ctx, basketX + 12, basketY - 8, 3);
  ctx.fillStyle = '#d4b840';
  drawEllipse(ctx, basketX + 35, basketY - 8, 12, 8);
  ctx.fillStyle = '#8a6a2a';
  drawPath(ctx, [[basketX + 30, basketY - 18], [basketX + 35, basketY - 25], [basketX + 40, basketY - 18]], '#8a6a2a');

  const umbX = blanketX + 50;
  const umbY = blanketY - 30;
  const umbColor = variant === 0 ? '#c84030' : '#3078c8';
  ctx.fillStyle = umbColor;
  ctx.beginPath();
  ctx.moveTo(umbX - 50, umbY);
  ctx.quadraticCurveTo(umbX, umbY - 40, umbX + 50, umbY);
  ctx.lineTo(umbX + 40, umbY + 5);
  ctx.quadraticCurveTo(umbX, umbY - 30, umbX - 40, umbY + 5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const x = umbX - 45 + i * 90 / 7;
    ctx.beginPath();
    ctx.moveTo(x, umbY);
    ctx.lineTo(umbX, umbY - 38);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3a3028';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(umbX, umbY);
  ctx.lineTo(umbX, umbY + 120);
  ctx.stroke();
  ctx.fillStyle = umbColor;
  drawCircle(ctx, umbX, umbY - 42, 6);

  const boatX = px + pw - 120;
  const boatY = lakeY + 60;
  const boatColor = variant === 0 ? '#5a4a3a' : '#4a3a2a';
  ctx.fillStyle = boatColor;
  ctx.beginPath();
  ctx.moveTo(boatX, boatY);
  ctx.quadraticCurveTo(boatX + 40, boatY - 10, boatX + 80, boatY);
  ctx.quadraticCurveTo(boatX + 40, boatY + 15, boatX, boatY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.moveTo(boatX + 10, boatY);
  ctx.quadraticCurveTo(boatX + 40, boatY + 5, boatX + 70, boatY);
  ctx.lineTo(boatX + 65, boatY + 12);
  ctx.quadraticCurveTo(boatX + 40, boatY + 10, boatX + 15, boatY + 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a3a2a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(boatX + 85, boatY);
  ctx.lineTo(boatX + 110, boatY - 30);
  ctx.stroke();
  drawCircle(ctx, boatX + 110, boatY - 30, 6);
  ctx.fillStyle = '#d4b884';
  drawRect(ctx, boatX + 20, boatY - 5, 8, 20);

  const duckCount = variant === 0 ? 3 : 4;
  for (let i = 0; i < duckCount; i++) {
    const dx = px + 200 + i * 70 + rand() * 20;
    const dy = lakeY + 30 + rand() * 50;
    ctx.fillStyle = '#f5e680';
    drawEllipse(ctx, dx, dy, 16, 9);
    drawCircle(ctx, dx + 18, dy - 6, 7);
    ctx.fillStyle = '#d4a820';
    drawPath(ctx, [[dx + 22, dy - 4], [dx + 28, dy - 2], [dx + 22, dy]], '#d4a820');
    ctx.fillStyle = '#1a1a1a';
    drawCircle(ctx, dx + 21, dy - 8, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    drawEllipse(ctx, dx + 2, dy - 2, 4, 2);
  }

  const kiteX = px + pw - 100;
  const kiteY = py + 100;
  const kiteColor = variant === 0 ? '#d4b840' : '#c840c8';
  ctx.fillStyle = kiteColor;
  ctx.beginPath();
  ctx.moveTo(kiteX, kiteY - 20);
  ctx.lineTo(kiteX + 20, kiteY);
  ctx.lineTo(kiteX, kiteY + 20);
  ctx.lineTo(kiteX - 20, kiteY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a3028';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(kiteX, kiteY - 20);
  ctx.lineTo(kiteX, kiteY + 20);
  ctx.moveTo(kiteX - 20, kiteY);
  ctx.lineTo(kiteX + 20, kiteY);
  ctx.stroke();
  ctx.strokeStyle = kiteColor;
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(kiteX, kiteY + 20 + i * 15);
    ctx.quadraticCurveTo(kiteX + 10 + (i % 2) * 20, kiteY + 28 + i * 15, kiteX, kiteY + 35 + i * 15);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(100,80,60,0.5)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(kiteX, kiteY + 20);
  ctx.quadraticCurveTo(kiteX - 50, kiteY + 80, blanketX + 50, lakeY - 20);
  ctx.stroke();
  ctx.setLineDash([]);

  const treeX = px + 60;
  const treeY = lakeY - 20;
  ctx.fillStyle = '#2a2018';
  drawRect(ctx, treeX - 8, treeY, 16, 80);
  ctx.fillStyle = '#1a1814';
  drawRect(ctx, treeX - 6, treeY, 12, 80);
  const foliageColor = variant === 0 ? '#2a4a28' : '#2a5a28';
  ctx.fillStyle = foliageColor;
  for (let i = 0; i < 7; i++) {
    drawCircle(ctx, treeX + (rand() - 0.5) * 40, treeY - 20 + (rand() - 0.5) * 40, 25 + rand() * 15);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  for (let i = 0; i < 5; i++) {
    drawCircle(ctx, treeX + (rand() - 0.5) * 30, treeY - 10 + (rand() - 0.5) * 30, 15 + rand() * 10);
  }
}

function drawBookshop(ctx, panel, variant, seed) {
  const rand = mulberry32(seed);
  const px = panel.x, py = panel.y, pw = panel.width, ph = panel.height;

  drawSkyGradient(ctx, panel, variant, 'bookshop');
  drawGround(ctx, panel, 0.72, '#2a241a');

  const floorY = py + ph * 0.72;
  ctx.fillStyle = '#1a1510';
  ctx.fillRect(px, floorY, pw, ph * 0.28);
  ctx.strokeStyle = '#2a221a';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    const y = floorY + i * 22;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px + pw, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(212,184,132,0.03)';
  for (let i = 0; i < 30; i++) {
    drawCircle(ctx, px + rand() * pw, floorY + rand() * (ph * 0.28), 1 + rand() * 2);
  }

  const shelfX = px + 40;
  const shelfY = py + 50;
  const shelfW = pw - 80;
  const shelfH = ph * 0.6;
  ctx.fillStyle = '#2a221a';
  drawRoundedRect(ctx, shelfX, shelfY, shelfW, shelfH, 4);
  ctx.fill();
  ctx.strokeStyle = '#3a3024';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, shelfX, shelfY, shelfW, shelfH, 4);
  ctx.stroke();
  ctx.fillStyle = '#3a3024';
  for (let i = 0; i < 5; i++) {
    const y = shelfY + 20 + i * 90;
    ctx.fillRect(shelfX + 10, y, shelfW - 20, 1.5);
    ctx.fillStyle = 'rgba(212,184,132,0.1)';
    drawRect(ctx, shelfX + 10, y - 30, shelfW - 20, 30);
    ctx.fillStyle = '#3a3024';
  }
  const bookColors = ['#4a3a2a', '#5a3a2a', '#6a4a2a', '#7a4a3a', '#8a5a3a', '#9a6a4a', '#aa7a5a', '#3a4a3a', '#4a3a4a'];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const bx = shelfX + 20 + col * 62;
      const by = shelfY + 30 + row * 90;
      const w = 12 + rand() * 30;
      const h = 40 + rand() * 30;
      const color = bookColors[Math.floor(rand() * bookColors.length)];
      ctx.fillStyle = color;
      drawRoundedRect(ctx, bx, by - h, w, h, 2);
      ctx.fill();
      if (rand() < 0.3) {
        ctx.strokeStyle = '#d4b884';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx + 2, by - h + 10);
        ctx.lineTo(bx + w - 2, by - h + 10);
        ctx.stroke();
      }
      if (rand() < 0.2) {
        ctx.fillStyle = '#d4b884';
        ctx.font = '8px serif';
        ctx.textAlign = 'center';
        ctx.fillText('|', bx + w / 2, by - h / 2);
      }
    }
  }
  if (variant === 1) {
    ctx.fillStyle = '#2a221a';
    drawRect(ctx, shelfX + 20 + 3 * 62, shelfY + 30 + 2 * 90 - 60, 40, 60);
  }

  const ladderX = shelfX + shelfW - 40;
  const ladderY = shelfY + shelfH - 20;
  const ladderColor = variant === 0 ? '#4a4038' : '#3a3028';
  ctx.strokeStyle = ladderColor;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(ladderX, ladderY);
  ctx.lineTo(ladderX, shelfY + 20);
  ctx.moveTo(ladderX + 30, ladderY);
  ctx.lineTo(ladderX + 30, shelfY + 20);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const ry = ladderY - 20 - i * 55;
    ctx.beginPath();
    ctx.moveTo(ladderX, ry);
    ctx.lineTo(ladderX + 30, ry);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a3028';
  drawRect(ctx, ladderX - 5, ladderY, 40, 10);

  const chairX = px + 100;
  const chairY = floorY - 100;
  const chairColor = variant === 0 ? '#4a3a2a' : '#5a4a3a';
  ctx.fillStyle = chairColor;
  drawRoundedRect(ctx, chairX, chairY, 90, 90, 8);
  ctx.fill();
  drawRoundedRect(ctx, chairX + 5, chairY - 40, 80, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  drawRoundedRect(ctx, chairX - 10, chairY, 12, 60, 4);
  drawRoundedRect(ctx, chairX + 88, chairY, 12, 60, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  drawRoundedRect(ctx, chairX + 15, chairY + 10, 60, 70, 4);
  drawRoundedRect(ctx, chairX + 10, chairY - 35, 70, 35, 4);

  const globeX = px + pw - 100;
  const globeY = shelfY + 80;
  const globeColor = variant === 0 ? '#2a3a4a' : '#2a4a3a';
  ctx.fillStyle = globeColor;
  drawCircle(ctx, globeX, globeY, 30);
  ctx.strokeStyle = 'rgba(212,184,132,0.4)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(globeX, globeY, 30, 15, Math.PI / 4 * i, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(globeX, globeY, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  drawCircle(ctx, globeX - 8, globeY - 8, 8);
  ctx.strokeStyle = '#d4b884';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(globeX, globeY + 30);
  ctx.lineTo(globeX, globeY + 50);
  ctx.lineTo(globeX - 15, globeY + 50);
  ctx.moveTo(globeX, globeY + 50);
  ctx.lineTo(globeX + 15, globeY + 50);
  ctx.stroke();
  ctx.fillStyle = '#3a3028';
  drawRect(ctx, globeX - 15, globeY + 50, 30, 4);

  const potX = px + pw - 100;
  const potY = floorY - 60;
  const potColor = variant === 0 ? '#c8c8c8' : '#b8b8b8';
  ctx.fillStyle = potColor;
  drawEllipse(ctx, potX, potY, 22, 18);
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 1;
  drawStrokeCircle(ctx, potX, potY, 22, 'rgba(0,0,0,0.15)', 1);
  ctx.strokeStyle = potColor;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(potX + 22, potY);
  ctx.quadraticCurveTo(potX + 40, potY - 5, potX + 45, potY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(potX - 22, potY - 10);
  ctx.quadraticCurveTo(potX - 35, potY - 10, potX - 35, potY + 10);
  ctx.stroke();
  ctx.fillStyle = '#d4b884';
  drawEllipse(ctx, potX, potY - 18, 14, 6);
  drawCircle(ctx, potX, potY - 24, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  drawCircle(ctx, potX - 5, potY - 22, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  drawEllipse(ctx, potX + 5, potY - 15, 10, 5);

  const dogX = chairX + 120;
  const dogY = floorY - 30;
  const dogColor = variant === 0 ? '#5a4a3a' : '#4a3a2a';
  ctx.fillStyle = dogColor;
  drawEllipse(ctx, dogX, dogY, 35, 20);
  drawCircle(ctx, dogX - 35, dogY - 5, 15);
  drawPath(ctx, [[dogX - 42, dogY - 18], [dogX - 55, dogY - 35], [dogX - 38, dogY - 20]], dogColor);
  for (let i = 0; i < 4; i++) {
    drawEllipse(ctx, dogX - 20 + i * 15, dogY + 20, 8, 15);
  }
  ctx.strokeStyle = dogColor;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(dogX + 35, dogY);
  ctx.quadraticCurveTo(dogX + 55, dogY - 10, dogX + 50, dogY + 10);
  ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  drawEllipse(ctx, dogX - 5, dogY - 5, 8, 4);
  drawEllipse(ctx, dogX + 5, dogY - 5, 8, 4);

  const winX = px + 60;
  const winY = py + 60;
  const winFrameColor = '#3a3028';
  ctx.fillStyle = winFrameColor;
  drawRoundedRect(ctx, winX, winY, 100, 140, 6);
  ctx.fill();
  const winGlassColor = variant === 0 ? '#2a3a4a' : '#2a4a4a';
  ctx.fillStyle = winGlassColor;
  drawRoundedRect(ctx, winX + 6, winY + 6, 88, 128, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 20; i++) {
    drawCircle(ctx, winX + 10 + rand() * 80, winY + 10 + rand() * 120, 1);
  }
  ctx.strokeStyle = '#1a1510';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(winX + 50, winY + 6);
  ctx.lineTo(winX + 50, winY + 134);
  ctx.moveTo(winX + 6, winY + 70);
  ctx.lineTo(winX + 94, winY + 70);
  ctx.stroke();
}

export const SCENES = [
  {
    id: 'bakery',
    name: 'Bakery Morning',
    diffs: [
      { cx: 220, cy: 130, radius: 22, kind: 'color', describe: 'Window glow color' },
      { cx: 290, cy: 90, radius: 30, kind: 'color', describe: 'Awning shade' },
      { cx: 290, cy: 50, radius: 30, kind: 'color', describe: 'Sign color' },
      { cx: 90, cy: 480, radius: 25, kind: 'missing', describe: 'Missing bread loaf' },
      { cx: 1120, cy: 700, radius: 25, kind: 'color', describe: 'Bicycle wheel color' },
      { cx: 220, cy: 130, radius: 20, kind: 'color', describe: 'Cat color' },
      { cx: 290, cy: 0, radius: 25, kind: 'color', describe: 'Hanging sign color' },
    ],
    paint: drawBakery,
  },
  {
    id: 'platform',
    name: 'Train Platform',
    diffs: [
      { cx: 220, cy: 140, radius: 25, kind: 'color', describe: 'Train body color' },
      { cx: 220, cy: 148, radius: 15, kind: 'color', describe: 'Train window tint' },
      { cx: 540, cy: 190, radius: 28, kind: 'color', describe: 'Clock face color' },
      { cx: 380, cy: 680, radius: 40, kind: 'missing', describe: 'Missing bench backrest' },
      { cx: 180, cy: 720, radius: 22, kind: 'color', describe: 'Suitcase color' },
      { cx: 580, cy: 380, radius: 20, kind: 'color', describe: 'Signal lamp color' },
      { cx: 260, cy: 180, radius: 18, kind: 'missing', describe: 'Missing pigeon' },
    ],
    paint: drawPlatform,
  },
  {
    id: 'picnic',
    name: 'Lakeside Picnic',
    diffs: [
      { cx: 190, cy: 230, radius: 35, kind: 'pattern', describe: 'Blanket pattern flipped' },
      { cx: 270, cy: 260, radius: 15, kind: 'color', describe: 'Apple color' },
      { cx: 170, cy: 130, radius: 40, kind: 'color', describe: 'Umbrella color' },
      { cx: 1120, cy: 700, radius: 25, kind: 'color', describe: 'Boat color' },
      { cx: 340, cy: 740, radius: 20, kind: 'added', describe: 'Extra duck' },
      { cx: 1240, cy: 180, radius: 25, kind: 'color', describe: 'Kite color' },
      { cx: 100, cy: 620, radius: 30, kind: 'color', describe: 'Tree foliage shade' },
    ],
    paint: drawPicnic,
  },
  {
    id: 'bookshop',
    name: 'Bookshop Corner',
    diffs: [
      { cx: 260, cy: 280, radius: 25, kind: 'missing', describe: 'Missing book' },
      { cx: 600, cy: 180, radius: 20, kind: 'color', describe: 'Ladder color' },
      { cx: 185, cy: 640, radius: 40, kind: 'color', describe: 'Armchair color' },
      { cx: 540, cy: 160, radius: 30, kind: 'color', describe: 'Globe color' },
      { cx: 540, cy: 660, radius: 25, kind: 'color', describe: 'Teapot shade' },
      { cx: 260, cy: 690, radius: 30, kind: 'color', describe: 'Dog color' },
      { cx: 150, cy: 210, radius: 40, kind: 'color', describe: 'Window glass tint' },
    ],
    paint: drawBookshop,
  },
];

export function getScene(id) {
  return SCENES.find(s => s.id === id);
}

export function getSceneIndex(id) {
  return SCENES.findIndex(s => s.id === id);
}