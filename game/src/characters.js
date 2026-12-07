// Characters: Pip the apprentice, Marla the lamplighter, and Lumen the
// glow-moth. Each reads by silhouette — Pip small with a red scarf, Marla
// tall with a shawl and a bun, Lumen a bright flutter of wings.

import { GROUND_Y } from './state.js';

// Draw Pip at his current position, walking with a two-step bob when he
// moves, scarf fluttering behind him.
export function drawPip(ctx, state) {
  const pip = state.pip;
  const bob = pip.walking ? Math.abs(Math.sin(pip.step / 130)) * 3 : 0;
  const legSwing = pip.walking ? Math.sin(pip.step / 130) * 7 : 0;
  ctx.save();
  ctx.translate(pip.x, pip.y - bob);
  ctx.scale(pip.facing, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(10, 10, 25, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#2e2a3a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(-3 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, -26); ctx.lineTo(4 - legSwing, 0); ctx.stroke();
  // Coat: deep teal, flared at the hem.
  ctx.fillStyle = '#2f6a6a';
  ctx.beginPath();
  ctx.moveTo(-11, -58);
  ctx.quadraticCurveTo(-16, -30, -13, -24);
  ctx.lineTo(13, -24);
  ctx.quadraticCurveTo(16, -30, 11, -58);
  ctx.closePath();
  ctx.fill();
  // Belt and brass buckle.
  ctx.fillStyle = '#6e4a22';
  ctx.fillRect(-12, -32, 24, 5);
  ctx.fillStyle = '#d8a83e';
  ctx.fillRect(-3, -33, 7, 7);
  // Red scarf, fluttering.
  ctx.fillStyle = '#c23b2e';
  ctx.beginPath();
  ctx.moveTo(-8, -56);
  ctx.quadraticCurveTo(-22, -52 + Math.sin(state.now / 200) * 2, -26, -44);
  ctx.quadraticCurveTo(-16, -46, -8, -48);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-9, -60, 18, 7);
  // Head and hair.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(1, -70, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(0, -74, 11, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(1, -72, 11, Math.PI * 0.9, Math.PI * 1.6); ctx.fill();
  // The little brass lantern Pip carries on his belt.
  ctx.fillStyle = '#b08a3e';
  ctx.fillRect(12, -40, 7, 10);
  ctx.fillStyle = 'rgba(255, 220, 140, 0.9)';
  ctx.fillRect(13, -38, 5, 6);
  ctx.restore();
}

// Draw Marla where she stands by the great lantern, leaning on her long
// lighting pole, shawl over her shoulders, grey bun.
export function drawMarla(ctx, state) {
  const lit = state.flags.lanternLit;
  const x = 872;
  const y = GROUND_Y + 18;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(10, 10, 25, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Long lighting pole she leans on.
  ctx.save();
  ctx.rotate(0.12);
  ctx.strokeStyle = '#5d4028';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(24, -108); ctx.lineTo(30, 0); ctx.stroke();
  ctx.fillStyle = '#d8a83e';
  ctx.beginPath(); ctx.arc(24, -110, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Long skirt.
  ctx.fillStyle = '#4a3a5e';
  ctx.beginPath();
  ctx.moveTo(-14, -72);
  ctx.quadraticCurveTo(-22, -30, -20, 0);
  ctx.lineTo(20, 0);
  ctx.quadraticCurveTo(22, -30, 14, -72);
  ctx.closePath();
  ctx.fill();
  // Shawl: deep plum, draped over the shoulders.
  ctx.fillStyle = '#6e2a4a';
  ctx.beginPath();
  ctx.moveTo(-16, -78);
  ctx.quadraticCurveTo(0, -88, 16, -78);
  ctx.quadraticCurveTo(12, -58, 0, -56);
  ctx.quadraticCurveTo(-12, -58, -16, -78);
  ctx.closePath();
  ctx.fill();
  // Arms, one resting on the pole.
  ctx.strokeStyle = '#4a3a5e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -70); ctx.lineTo(20, -96); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -70); ctx.lineTo(20, -40); ctx.stroke();
  // Head: kind face, grey bun, warm eyes.
  ctx.fillStyle = '#e8c49a';
  ctx.beginPath(); ctx.arc(0, -92, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfcfd8';
  ctx.beginPath(); ctx.arc(0, -96, 12, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -106, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2a3a';
  ctx.beginPath(); ctx.arc(-4, -92, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5, -92, 1.6, 0, Math.PI * 2); ctx.fill();
  // Smile, wider once the lantern burns.
  ctx.strokeStyle = '#8a5a3a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(1, -86, lit ? 5 : 3.5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

// Draw Lumen the glow-moth: in her cage, fluttering beside Pip once she
// trusts him, or dancing at the lantern once it is lit.
export function drawMoth(ctx, state) {
  const moth = state.moth;
  let x; let y;
  if (moth.mode === 'caged') {
    x = 1056; y = GROUND_Y - 142;
  } else if (moth.mode === 'follow') {
    x = state.pip.x + 34 * state.pip.facing;
    y = state.pip.y - 96 + Math.sin(state.now / 260) * 8;
  } else { // 'lantern'
    const t = state.now / 500;
    x = 760 + Math.sin(t) * 46;
    y = GROUND_Y - 300 + Math.cos(t * 1.3) * 22;
  }
  const flap = Math.sin(state.now / 70) * 0.7;
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = '#ffd98a';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  // Wings.
  ctx.fillStyle = 'rgba(255, 220, 150, 0.9)';
  ctx.save(); ctx.rotate(-0.5 - flap * 0.3); ctx.beginPath(); ctx.ellipse(-6, -4, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.rotate(0.5 + flap * 0.3); ctx.beginPath(); ctx.ellipse(6, -4, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // Antennae.
  ctx.strokeStyle = '#8a6a2e';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-2, -4); ctx.quadraticCurveTo(-5, -10, -8, -11); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -4); ctx.quadraticCurveTo(5, -10, 8, -11); ctx.stroke();
  ctx.restore();
}
