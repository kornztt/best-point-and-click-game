// Render: one frame of the game, composited in order — painted scene,
// characters, hotspot markers, dialogue bar, inventory strip, cursor label,
// and the ending overlay.

import { VIEW_W, VIEW_H } from './state.js';
import { drawScene } from './scene.js';
import { drawPip, drawMarla, drawMoth } from './characters.js';
import { drawInventory, roundRect } from './inventory.js';
import { HOTSPOTS, markerY } from './puzzles.js';
import { cursorLabel } from './input.js';
import { ENDING_LINES } from './story.js';

// Draw one frame. Returns the inventory slot rectangles for input.
export function renderFrame(ctx, state) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawScene(ctx, state);
  drawHotspotMarkers(ctx, state);
  drawMarla(ctx, state);
  drawPip(ctx, state);
  drawMoth(ctx, state);
  const slots = drawInventory(ctx, state);
  drawDialogueBar(ctx, state);
  drawCursorLabel(ctx, state);
  if (state.ending) drawEnding(ctx, state);
  return slots;
}

// Pulsing gold markers over every hotspot, each with its name beneath, so
// the yard reads as usable at a glance — even in a shrunken screenshot.
function drawHotspotMarkers(ctx, state) {
  const pulse = 0.55 + 0.35 * Math.sin(state.now / 350);
  ctx.save();
  ctx.textAlign = 'center';
  for (const h of HOTSPOTS) {
    const hovered = state.hovered && state.hovered.kind === 'hotspot' && state.hovered.id === h.id;
    const y = markerY(h);
    ctx.globalAlpha = hovered ? 1 : pulse;
    // Ring.
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.beginPath();
    ctx.arc(h.x, y, hovered ? 13 : 10, 0, Math.PI * 2);
    ctx.stroke();
    // Diamond.
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.moveTo(h.x, y - 6);
    ctx.lineTo(h.x + 5, y);
    ctx.lineTo(h.x, y + 6);
    ctx.lineTo(h.x - 5, y);
    ctx.closePath();
    ctx.fill();
    // Name chip.
    ctx.globalAlpha = 1;
    ctx.font = 'bold 12px Georgia, serif';
    const w = ctx.measureText(h.label).width + 14;
    ctx.fillStyle = 'rgba(20, 18, 36, 0.8)';
    roundRect(ctx, h.x - w / 2, y + 16, w, 20, 9);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText(h.label, h.x, y + 30);
  }
  ctx.restore();
}

// The dialogue bar along the bottom: speaker, line, and a hint line when
// the game has advice. Always visible.
function drawDialogueBar(ctx, state) {
  const y = VIEW_H - 108;
  ctx.save();
  ctx.fillStyle = 'rgba(16, 14, 30, 0.88)';
  ctx.fillRect(0, y, VIEW_W, 108);
  ctx.strokeStyle = '#8a7a5c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(VIEW_W, y);
  ctx.stroke();
  // Speaker name in gold.
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#ffd98a';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue.speaker, 28, y + 28);
  // The line, wrapped to two rows.
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#f2ead8';
  wrapText(ctx, state.dialogue.line, 28, y + 54, VIEW_W - 56, 24);
  // Hint line, while it lasts.
  if (state.hint && state.now < state.hintUntil) {
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillStyle = '#a8c8e8';
    ctx.fillText('✦ ' + state.hint, 28, y + 96);
  } else {
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = 'rgba(200, 190, 160, 0.75)';
    ctx.fillText('Click the ground to walk · Click a glowing marker to use it · 1–4 pick an item · Right-click puts it away', 28, y + 96);
  }
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      line = word;
      row++;
      if (row > 1) break;
    } else {
      line = test;
    }
  }
  if (row <= 1) ctx.fillText(line, x, y + row * lineHeight);
}

// A small label following the mouse, saying what the cursor answers to.
function drawCursorLabel(ctx, state) {
  const label = cursorLabel(state);
  if (!label || state.mouse.x < 0) return;
  ctx.save();
  ctx.font = '13px Georgia, serif';
  const w = ctx.measureText(label).width + 16;
  let x = state.mouse.x + 16;
  let y = state.mouse.y + 18;
  if (x + w > VIEW_W) x = state.mouse.x - w - 8;
  if (y > VIEW_H - 120) y = state.mouse.y - 34;
  ctx.fillStyle = 'rgba(20, 18, 36, 0.9)';
  roundRect(ctx, x, y, w, 22, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 8, y + 15);
  ctx.restore();
}

// The ending overlay: gold light, the three closing lines, and a restart
// note. The game stays open so the screenshot shows the lit lantern.
function drawEnding(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(20, 14, 6, 0.45)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('The Lantern Burns Again', VIEW_W / 2, 210);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#f2ead8';
  ENDING_LINES.forEach((line, i) => {
    ctx.fillText(line, VIEW_W / 2, 260 + i * 30);
  });
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = '#ffd98a';
  ctx.fillText('Click anywhere to play the night again.', VIEW_W / 2, 380);
  ctx.restore();
}
