// Input: mouse and keyboard for the yard. Click the ground to walk, click
// a hotspot to use it, click an inventory slot to arm an item, right-click
// to put an item away. The cursor always says what answers back.

import { VIEW_W, VIEW_H, sendPipTo, say } from './state.js';
import { hotspotAt, actOnHotspot, useOnHotspot } from './puzzles.js';
import { ITEMS } from './inventory.js';
import { startAudio, playClick } from './audio.js';

// Convert a pointer event's client position into logical game coordinates.
export function toLogical(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const offsetX = (rect.width - VIEW_W * scale) / 2;
  const offsetY = (rect.height - VIEW_H * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}

// Wire the canvas up. `getSlots` returns the inventory slot rectangles the
// last frame drew; `getState` returns the live game state.
export function wireInput(canvas, getState, getSlots, onFirstGesture) {
  let gestured = false;
  const gesture = () => {
    if (!gestured) {
      gestured = true;
      startAudio();
      if (onFirstGesture) onFirstGesture();
    }
  };

  canvas.addEventListener('pointermove', (event) => {
    const state = getState();
    const pos = toLogical(canvas, event);
    state.mouse = pos;
    const slots = getSlots();
    const slot = slots.find((s) => pos.x >= s.x && pos.x <= s.x + s.w && pos.y >= s.y && pos.y <= s.y + s.h);
    if (slot) {
      state.hovered = { kind: 'item', id: slot.id, label: ITEMS[slot.id].name };
      canvas.style.cursor = 'pointer';
      return;
    }
    const hotspot = hotspotAt(pos.x, pos.y);
    if (hotspot) {
      const label = state.selectedItem
        ? `Use ${ITEMS[state.selectedItem].name} on ${hotspot.label}`
        : hotspot.id === 'marla' ? 'Talk to Marla' : hotspot.label;
      state.hovered = { kind: 'hotspot', id: hotspot.id, label };
      canvas.style.cursor = 'pointer';
    } else {
      state.hovered = null;
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('pointerdown', (event) => {
    gesture();
    const state = getState();
    if (state.ending) {
      // After the ending, any click restarts the night (handled in main.js).
      return;
    }
    const pos = toLogical(canvas, event);
    if (event.button === 2) {
      // Right-click: put the armed item away.
      if (state.selectedItem) {
        state.selectedItem = null;
        playClick();
      }
      return;
    }
    const slots = getSlots();
    const slot = slots.find((s) => pos.x >= s.x && pos.x <= s.x + s.w && pos.y >= s.y && pos.y <= s.y + s.h);
    if (slot) {
      state.selectedItem = state.selectedItem === slot.id ? null : slot.id;
      playClick();
      return;
    }
    const hotspot = hotspotAt(pos.x, pos.y);
    if (hotspot) {
      playClick();
      if (state.selectedItem) useOnHotspot(state, state.selectedItem, hotspot);
      else actOnHotspot(state, hotspot);
      return;
    }
    // Bare ground: walk there. Pip answers at once.
    if (pos.y > 470 && pos.y < 700) {
      sendPipTo(state, pos.x);
      state.pip.y = 578;
      playClick();
    }
  });

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  window.addEventListener('keydown', (event) => {
    gesture();
    const state = getState();
    if (event.key === 'Escape') {
      state.selectedItem = null;
      return;
    }
    // Number keys arm inventory items: 1, 2, 3, 4.
    const index = ['1', '2', '3', '4'].indexOf(event.key);
    if (index >= 0 && index < state.inventory.length) {
      const id = state.inventory[index];
      state.selectedItem = state.selectedItem === id ? null : id;
      playClick();
      return;
    }
    // Arrow keys walk Pip left and right.
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const dir = event.key === 'ArrowLeft' ? -1 : 1;
      sendPipTo(state, state.pip.x + dir * 120);
      state.pip.y = 578;
    }
  });
}

// What the cursor label should read right now, or null.
export function cursorLabel(state) {
  if (state.hovered) return state.hovered.label;
  if (state.selectedItem) return `Using ${ITEMS[state.selectedItem].name} — click something in the yard`;
  return null;
}
