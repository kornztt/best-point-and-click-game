// The painted yard: every backdrop shape of Emberwick's lantern yard,
// drawn in code with gradients and soft light. The great lantern is the
// focal point; everything else frames it.

import { VIEW_W, VIEW_H, GROUND_Y } from './state.js';

// Draw the whole backdrop: sky, moon, rooftops, wall, ground, and the
// yard's fixtures. `lit` true once the great lantern burns.
export function drawScene(ctx, state) {
  const lit = state.flags.lanternLit;
  drawSky(ctx, lit);
  drawMoon(ctx);
  drawRooftops(ctx);
  drawWall(ctx);
  drawGround(ctx, lit);
  drawGate(ctx, state);
  drawBench(ctx);
  drawBarrel(ctx, state);
  drawCagePost(ctx, state);
  drawGreatLantern(ctx, state);
  drawEmbers(ctx, state);
}

function drawSky(ctx, lit) {
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  if (lit) {
    sky.addColorStop(0, '#2a2350');
    sky.addColorStop(0.45, '#5b3a63');
    sky.addColorStop(0.75, '#b06a4e');
    sky.addColorStop(1, '#3a2a44');
  } else {
    sky.addColorStop(0, '#0e1830');
    sky.addColorStop(0.45, '#1d2c52');
    sky.addColorStop(0.75, '#3d4a72');
    sky.addColorStop(1, '#232c4a');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Early stars, fading where the lantern light will fall.
  ctx.save();
  ctx.globalAlpha = lit ? 0.35 : 0.85;
  ctx.fillStyle = '#e8ecff';
  const stars = [[90, 70], [210, 130], [330, 60], [470, 110], [620, 55], [760, 95], [900, 50], [1030, 120], [1150, 70], [150, 190], [540, 170], [980, 180], [700, 150], [60, 260], [1210, 200]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMoon(ctx) {
  ctx.save();
  ctx.shadowColor = '#f4ead0';
  ctx.shadowBlur = 60;
  ctx.fillStyle = '#f2e7c8';
  ctx.beginPath();
  ctx.arc(1050, 120, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ddd2ae';
  ctx.beginPath(); ctx.arc(1035, 108, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1065, 132, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1058, 100, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawRooftops(ctx) {
  // Distant Emberwick: a row of sleepy rooftops under the dusk.
  ctx.fillStyle = '#141d38';
  const roofs = [
    [0, 330, 180, 60], [150, 300, 220, 90], [340, 340, 170, 50],
    [480, 305, 210, 85], [660, 345, 180, 45], [810, 310, 200, 80],
    [980, 340, 160, 50], [1110, 305, 170, 85],
  ];
  for (const [x, y, w, h] of roofs) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y - 160);
    ctx.lineTo(x + w / 2, y - h);
    ctx.lineTo(x + w, GROUND_Y - 160);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x + 8, y - h + 18, w - 16, GROUND_Y - 160 - (y - h + 18));
  }
  // A few warm windows already lit in the town.
  ctx.fillStyle = '#ffca6a';
  const windows = [[200, 380], [420, 400], [560, 375], [880, 395], [1170, 385], [720, 410]];
  for (const [x, y] of windows) {
    ctx.fillRect(x, y, 12, 16);
  }
}

function drawWall(ctx) {
  // The low stone wall that holds the yard, with moss on its top.
  ctx.fillStyle = '#4a4360';
  ctx.fillRect(0, GROUND_Y - 176, VIEW_W, 26);
  ctx.fillStyle = '#5d5678';
  ctx.fillRect(0, GROUND_Y - 176, VIEW_W, 7);
  ctx.fillStyle = '#6f7d4a';
  for (let x = 20; x < VIEW_W; x += 90) {
    ctx.beginPath();
    ctx.ellipse(x, GROUND_Y - 176, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Stone seams.
  ctx.strokeStyle = 'rgba(20, 20, 40, 0.5)';
  ctx.lineWidth = 2;
  for (let x = 60; x < VIEW_W; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y - 169);
    ctx.lineTo(x, GROUND_Y - 150);
    ctx.stroke();
  }
}

function drawGround(ctx, lit) {
  const g = ctx.createLinearGradient(0, GROUND_Y - 150, 0, VIEW_H);
  g.addColorStop(0, lit ? '#6b5a44' : '#3a3a55');
  g.addColorStop(1, lit ? '#4a3826' : '#232338');
  ctx.fillStyle = g;
  ctx.fillRect(0, GROUND_Y - 150, VIEW_W, VIEW_H - GROUND_Y + 150);
  // Cobbles, kept quiet so the fixtures and characters carry the scene.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#14142a';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 16; col++) {
      const x = col * 84 + (row % 2) * 42 + 8;
      const y = GROUND_Y - 140 + row * 44;
      ctx.beginPath();
      ctx.ellipse(x, y, 30, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  // A worn path from the gate to the lantern.
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#8a7a5c';
  ctx.beginPath();
  ctx.moveTo(1180, VIEW_H);
  ctx.quadraticCurveTo(950, 640, 830, 610);
  ctx.quadraticCurveTo(760, 600, 700, 640);
  ctx.lineTo(700, VIEW_H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawGate(ctx, state) {
  // The garden gate at the far right, locked until the light returns.
  const open = state.flags.lanternLit;
  ctx.save();
  ctx.translate(1150, GROUND_Y - 150);
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(-8, 0, 12, 150);
  ctx.fillRect(96, 0, 12, 150);
  ctx.fillStyle = '#3a2f4a';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.arc(102, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  // Iron bars; the gate swings open once the lantern burns.
  ctx.strokeStyle = '#241d33';
  ctx.lineWidth = 7;
  ctx.save();
  if (open) { ctx.translate(96, 0); ctx.rotate(-0.5); ctx.translate(-96, 0); }
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(6 + i * 20, 4);
    ctx.lineTo(6 + i * 20, 146);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(102, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 110); ctx.lineTo(102, 110); ctx.stroke();
  ctx.restore();
  if (!open) {
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(52, 78, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6e5620';
    ctx.beginPath(); ctx.arc(52, 78, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawBench(ctx) {
  // Marla's workbench on the left: planks, oil rags, the brass oil can.
  ctx.save();
  ctx.translate(120, GROUND_Y - 96);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(-70, 0, 150, 12);
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(-70, -8, 150, 10);
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(-62, 12, 10, 84);
  ctx.fillRect(62, 12, 10, 84);
  // Oil rags.
  ctx.fillStyle = '#7a6a8a';
  ctx.beginPath(); ctx.ellipse(-38, -14, 22, 8, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a7a9a';
  ctx.beginPath(); ctx.ellipse(28, -13, 18, 7, 0.3, 0, Math.PI * 2); ctx.fill();
  // Brass oil can, catching what little light there is.
  ctx.fillStyle = '#b08a3e';
  ctx.beginPath(); ctx.ellipse(52, -22, 12, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(46, -40, 12, 10);
  ctx.strokeStyle = '#b08a3e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(60, -34); ctx.quadraticCurveTo(74, -30, 72, -14); ctx.stroke();
  // A coil of damp spare wick.
  ctx.strokeStyle = '#c9b896';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(-8, -16, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-8, -16, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawBarrel(ctx, state) {
  // The rain barrel: staves, hoops, and the silver glint at the bottom.
  ctx.save();
  ctx.translate(330, GROUND_Y - 8);
  ctx.fillStyle = '#5d4028';
  ctx.beginPath();
  ctx.moveTo(-34, -92);
  ctx.quadraticCurveTo(-40, -40, -30, 0);
  ctx.lineTo(30, 0);
  ctx.quadraticCurveTo(40, -40, 34, -92);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2818';
  ctx.lineWidth = 2;
  for (const x of [-18, 0, 18]) {
    ctx.beginPath(); ctx.moveTo(x, -90); ctx.lineTo(x - 3, -2); ctx.stroke();
  }
  ctx.strokeStyle = '#8a8a9a';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-37, -70); ctx.quadraticCurveTo(0, -62, 37, -70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-38, -24); ctx.quadraticCurveTo(0, -16, 38, -24); ctx.stroke();
  // Rainwater surface, and the glint of Marla's thimble until it is fished out.
  ctx.fillStyle = '#2c3a5e';
  ctx.beginPath(); ctx.ellipse(0, -88, 32, 7, 0, 0, Math.PI * 2); ctx.fill();
  if (!state.flags.fishedThimble) {
    ctx.save();
    const tw = 0.6 + 0.4 * Math.sin(state.now / 300);
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#e8f2ff';
    ctx.beginPath();
    ctx.moveTo(0, -96); ctx.lineTo(5, -88); ctx.lineTo(0, -82); ctx.lineTo(-5, -88);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawCagePost(ctx, state) {
  // A wooden post with Lumen's little cage hanging from it.
  ctx.save();
  ctx.translate(1010, GROUND_Y - 8);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(-7, -190, 14, 190);
  ctx.fillRect(-7, -190, 60, 10);
  ctx.fillStyle = '#5d4028';
  ctx.beginPath(); ctx.arc(-40, -150, 4, 0, Math.PI * 2); ctx.fill();
  // The cage hangs from the arm.
  const sway = Math.sin(state.now / 900) * 0.03;
  ctx.save();
  ctx.translate(46, -180);
  ctx.rotate(sway);
  ctx.strokeStyle = '#8a6a2e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke();
  // Cage body: brass ribs and a warm glow while Lumen is inside.
  const inCage = state.moth.mode === 'caged';
  ctx.fillStyle = 'rgba(255, 190, 90, 0.18)';
  ctx.beginPath(); ctx.ellipse(0, 52, 24, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a8842e';
  ctx.beginPath(); ctx.ellipse(0, 52, 24, 34, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 86); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, 52); ctx.lineTo(24, 52); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 20, 12, 5, 0, 0, Math.PI * 2); ctx.stroke();
  if (inCage) {
    ctx.save();
    ctx.shadowColor = '#ffd98a';
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath(); ctx.arc(0, 56, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

function drawGreatLantern(ctx, state) {
  // The great lantern: tall iron post, brass crown, glass house. The focal
  // point of the whole scene, at the centre-right of the yard.
  const lit = state.flags.lanternLit;
  const cx = 760;
  const baseY = GROUND_Y - 8;
  ctx.save();
  // Light spill on the ground when lit.
  if (lit) {
    const pool = ctx.createRadialGradient(cx, baseY, 10, cx, baseY, 340);
    pool.addColorStop(0, 'rgba(255, 200, 110, 0.5)');
    pool.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 6, 340, 60, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Post.
  ctx.fillStyle = '#241d33';
  ctx.fillRect(cx - 10, baseY - 250, 20, 250);
  ctx.fillStyle = '#2e2742';
  ctx.fillRect(cx - 16, baseY - 250, 32, 12);
  ctx.fillRect(cx - 22, baseY - 12, 44, 12);
  // Brass crown and finial.
  ctx.fillStyle = '#a8842e';
  ctx.beginPath();
  ctx.moveTo(cx - 46, baseY - 250);
  ctx.lineTo(cx + 46, baseY - 250);
  ctx.lineTo(cx + 34, baseY - 292);
  ctx.lineTo(cx - 34, baseY - 292);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath(); ctx.arc(cx, baseY - 300, 7, 0, Math.PI * 2); ctx.fill();
  // Glass house.
  ctx.save();
  if (lit) {
    ctx.shadowColor = '#ffbe5a';
    ctx.shadowBlur = 70;
  }
  const glass = ctx.createLinearGradient(cx - 34, 0, cx + 34, 0);
  if (lit) {
    glass.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
    glass.addColorStop(0.5, 'rgba(255, 240, 190, 0.98)');
    glass.addColorStop(1, 'rgba(255, 214, 130, 0.95)');
  } else {
    glass.addColorStop(0, 'rgba(120, 140, 170, 0.35)');
    glass.addColorStop(0.5, 'rgba(160, 175, 200, 0.25)');
    glass.addColorStop(1, 'rgba(120, 140, 170, 0.35)');
  }
  ctx.fillStyle = glass;
  ctx.fillRect(cx - 34, baseY - 292, 68, 42);
  ctx.restore();
  // Iron frame over the glass: a centre mullion and a mid bar, so the
  // glass house reads as a lantern and not a sign.
  ctx.strokeStyle = '#241d33';
  ctx.lineWidth = 4;
  ctx.strokeRect(cx - 34, baseY - 292, 68, 42);
  ctx.beginPath(); ctx.moveTo(cx, baseY - 292); ctx.lineTo(cx, baseY - 250); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 34, baseY - 271); ctx.lineTo(cx + 34, baseY - 271); ctx.stroke();
  // The wick: dark and soaked, or burning gold.
  if (lit) {
    ctx.save();
    ctx.shadowColor = '#ffdf8a';
    ctx.shadowBlur = 26;
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 272, 7, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (state.flags.wickFitted) {
    ctx.fillStyle = '#d8cbb0';
    ctx.fillRect(cx - 3, baseY - 282, 6, 12);
  } else {
    ctx.fillStyle = '#2e2a33';
    ctx.fillRect(cx - 3, baseY - 282, 6, 12);
  }
  // Halo when lit.
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.5 + 0.1 * Math.sin(state.now / 400);
    const halo = ctx.createRadialGradient(cx, baseY - 271, 8, cx, baseY - 271, 190);
    halo.addColorStop(0, 'rgba(255, 210, 120, 0.55)');
    halo.addColorStop(1, 'rgba(255, 210, 120, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, baseY - 271, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawEmbers(ctx, state) {
  // Drifting embers and fireflies, placed by the seeded rng at load.
  if (state.embers.length === 0) return;
  ctx.save();
  const lit = state.flags.lanternLit;
  for (const e of state.embers) {
    const drift = Math.sin((state.now + e.phase) / 1400) * 14;
    const bob = Math.cos((state.now + e.phase) / 1100) * 10;
    const x = e.x + drift;
    const y = e.y + bob + (lit ? -((state.now / 40 + e.phase) % 90) * 0.12 : 0);
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin((state.now + e.phase) / 500);
    ctx.fillStyle = lit ? '#ffcf7a' : '#9fb4e8';
    ctx.beginPath();
    ctx.arc(x, y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
