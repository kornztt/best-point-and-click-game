// Game state for The Last Light of Emberwick: one mutable object the whole
// game reads, plus a tiny seeded random generator so every run (and every
// screenshot) of the same state looks the same.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const GROUND_Y = 560; // where feet stand when walking the yard

// A small deterministic generator (mulberry32). The seed comes from the URL
// (?seed=) or defaults to 7, so screenshots never wobble.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function freshState() {
  return {
    seed: 7,
    rng: makeRng(7),
    // Story flags: what Pip has done. Marla's lines read these, so she
    // remembers every deed.
    flags: {
      metMarla: false,
      knowsWick: false,
      fishedThimble: false,
      gaveThimble: false,
      hasDryWick: false,
      wickFitted: false,
      mothCalmed: false,
      lanternLit: false,
      endingShown: false,
    },
    // Where Pip stands and where he is walking to (null when idle).
    pip: { x: 220, y: GROUND_Y + 18, targetX: null, facing: 1, walking: false, step: 0 },
    // The glow-moth Lumen: caged, then following Pip, then at the lantern.
    moth: { mode: 'caged', x: 0, y: 0, wing: 0 },
    // Inventory: objects Pip carries, in order. Starts with two.
    inventory: ['hook', 'biscuit'],
    selectedItem: null, // id of the inventory item armed for use, or null
    // Dialogue bar: who speaks and what they say. Always on screen.
    dialogue: { speaker: 'Pip', line: 'The great lantern is dark, and dusk is coming on. Marla will know what to do.' },
    // A short-lived hint line shown under the dialogue when the player
    // tries something that does not work yet.
    hint: '',
    hintUntil: 0,
    // Hovered hotspot id (for the cursor label), set by input handling.
    hovered: null,
    // Mouse position in logical coordinates, for tooltips.
    mouse: { x: -1, y: -1 },
    // Elapsed milliseconds since the game started (drives animation).
    now: 0,
    // Fireflies / embers drifting in the yard, placed by the seeded rng.
    embers: [],
    // Which story beat the ending overlay shows.
    ending: false,
  };
}

// Reset the walk target and facing when Pip is told to go somewhere.
export function sendPipTo(state, x) {
  const clamped = Math.max(70, Math.min(1210, x));
  state.pip.targetX = clamped;
  state.pip.facing = clamped >= state.pip.x ? 1 : -1;
  state.pip.walking = true;
}

// Advance Pip one frame toward his target. Returns true while walking.
export function stepPip(state, dt) {
  const pip = state.pip;
  if (pip.targetX === null) { pip.walking = false; return false; }
  const speed = 260; // logical pixels per second: brisk, never a wait
  const dx = pip.targetX - pip.x;
  const step = speed * (dt / 1000);
  if (Math.abs(dx) <= step) {
    pip.x = pip.targetX;
    pip.targetX = null;
    pip.walking = false;
  } else {
    pip.x += Math.sign(dx) * step;
    pip.facing = Math.sign(dx);
    pip.walking = true;
    pip.step += dt;
  }
  return pip.walking;
}

export function say(state, speaker, line) {
  state.dialogue = { speaker, line };
  state.hint = '';
}

export function hint(state, text) {
  state.hint = text;
  state.hintUntil = state.now + 5200;
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}
