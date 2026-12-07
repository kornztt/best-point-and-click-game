// Inventory: what Pip carries, what each thing is called, and how its icon
// is painted in the strip. The strip always shows, top-left, so the two
// objects Pip starts with are visible in every screenshot.

export const ITEMS = {
  hook: { name: 'Brass Hook', blurb: 'Long, curved, good for fishing things out of deep places.' },
  biscuit: { name: 'Moth Biscuit', blurb: 'Honey, oats and a pinch of moonpetal. Lumen\'s favourite.' },
  thimble: { name: 'Silver Thimble', blurb: 'Marla\'s good luck. It glints, even in the dark.' },
  wick: { name: 'Dry Wick', blurb: 'Kept dry in Marla\'s apron all day. It smells faintly of lavender.' },
};

// Draw one item's icon inside a square of side `size` at (x, y).
export function drawItemIcon(ctx, id, x, y, size) {
  const s = size / 48;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (id === 'hook') {
    ctx.strokeStyle = '#d8b45e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(10, 4);
    ctx.lineTo(10, 30);
    ctx.arc(18, 30, 8, Math.PI, 0, false);
    ctx.lineTo(26, 22);
    ctx.stroke();
    ctx.fillStyle = '#f2d98a';
    ctx.beginPath(); ctx.arc(10, 6, 4, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'biscuit') {
    ctx.fillStyle = '#c98f4a';
    ctx.beginPath(); ctx.arc(24, 24, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a86f32';
    ctx.beginPath(); ctx.arc(18, 20, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(29, 27, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(23, 31, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b96a';
    ctx.beginPath(); ctx.arc(24, 24, 15, Math.PI * 1.1, Math.PI * 1.6); ctx.fill();
  } else if (id === 'thimble') {
    const g = ctx.createLinearGradient(14, 8, 34, 40);
    g.addColorStop(0, '#f2f6ff');
    g.addColorStop(1, '#9aa8c8');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(14, 40);
    ctx.lineTo(17, 12);
    ctx.quadraticCurveTo(24, 6, 31, 12);
    ctx.lineTo(34, 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7a88aa';
    for (const [dx, dy] of [[20, 18], [28, 18], [24, 26], [19, 32], [29, 32]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  } else if (id === 'wick') {
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, 12);
    ctx.quadraticCurveTo(34, 20, 30, 34);
    ctx.quadraticCurveTo(28, 42, 20, 40);
    ctx.stroke();
    ctx.strokeStyle = '#b8a888';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(16, 18); ctx.lineTo(30, 26); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, 28); ctx.lineTo(28, 34); ctx.stroke();
  }
  ctx.restore();
}

// Draw the inventory strip: a wooden satchel bar with one slot per item,
// the selected item raised and glowing. Returns the slot rectangles so the
// input layer can click them.
export function drawInventory(ctx, state) {
  const slots = [];
  const x0 = 24;
  const y0 = 24;
  const slot = 64;
  const gap = 10;
  ctx.save();
  // Satchel label.
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = 'rgba(232, 220, 190, 0.9)';
  ctx.fillText("PIP'S SATCHEL", x0 + 2, y0 - 8);
  for (let i = 0; i < state.inventory.length; i++) {
    const id = state.inventory[i];
    const x = x0 + i * (slot + gap);
    const y = y0;
    const selected = state.selectedItem === id;
    slots.push({ id, x, y, w: slot, h: slot });
    ctx.fillStyle = selected ? '#6e5620' : 'rgba(30, 26, 44, 0.85)';
    ctx.strokeStyle = selected ? '#ffd98a' : '#8a7a5c';
    ctx.lineWidth = selected ? 3 : 2;
    roundRect(ctx, x, y, slot, slot, 10);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, id, x + 8, y + 6, 48);
    ctx.font = '11px Georgia, serif';
    ctx.fillStyle = '#e8dcbe';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, x + slot / 2, y + slot + 15);
    ctx.textAlign = 'left';
    if (selected) {
      ctx.font = 'italic 12px Georgia, serif';
      ctx.fillStyle = '#ffd98a';
      ctx.fillText('Click a thing in the yard to use it — right-click to put it away.', x0, y + slot + 34);
    }
  }
  ctx.restore();
  return slots;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
