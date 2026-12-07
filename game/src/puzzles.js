// Puzzles: the hotspots of the yard, what happens when Pip clicks one,
// and the story-driven rules for using inventory items. Nothing is solved
// by combining everything with everything: each step follows from the
// story Marla tells.

import { say, hint, addItem, removeItem, hasItem, sendPipTo } from './state.js';
import { marlaLines, EXAMINE, wrongUse } from './story.js';

// Hotspots, in logical coordinates. `stand` is where Pip walks to before
// acting; `r` is the click radius; `label` is what the cursor says.
export const HOTSPOTS = [
  { id: 'lantern', label: 'Great Lantern', x: 760, y: 300, r: 70, stand: 700 },
  { id: 'marla', label: 'Marla', x: 872, y: 480, r: 55, stand: 800 },
  { id: 'barrel', label: 'Rain Barrel', x: 330, y: 500, r: 55, stand: 400 },
  { id: 'bench', label: 'Workbench', x: 120, y: 500, r: 60, stand: 200 },
  { id: 'cage', label: "Lumen's Cage", x: 1056, y: 400, r: 55, stand: 980 },
  { id: 'gate', label: 'Garden Gate', x: 1200, y: 480, r: 55, stand: 1120 },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
    // The floating gold marker above the fixture answers too.
    const my = markerY(h);
    const mdx = x - h.x;
    const mdy = y - my;
    if (mdx * mdx + mdy * mdy <= 26 * 26) return h;
  }
  return null;
}

// Where a hotspot's marker floats: above its fixture, clear of the art.
// (render.js draws the markers at these same heights.)
export function markerY(h) {
  if (h.id === 'lantern') return 190;
  if (h.id === 'marla') return 400;
  if (h.id === 'barrel') return 430;
  if (h.id === 'bench') return 430;
  if (h.id === 'cage') return 300;
  if (h.id === 'gate') return 380;
  return h.y - 60;
}

// Marla talks in turns: each click takes the next line of her current
// branch, then loops on the last one.
const marlaCursor = { branch: -1, line: 0 };

export function talkToMarla(state) {
  const lines = marlaLines(state);
  const key = lines.map((l) => l[1]).join('|');
  if (marlaCursor.branch !== key) {
    marlaCursor.branch = key;
    marlaCursor.line = 0;
  } else {
    marlaCursor.line = Math.min(marlaCursor.line + 1, lines.length - 1);
  }
  const [speaker, line] = lines[marlaCursor.line];
  say(state, speaker, line);
  if (!state.flags.metMarla) {
    state.flags.metMarla = true;
    state.flags.knowsWick = true;
  }
}

// Pip looks at a hotspot: a line of description in the dialogue bar.
export function examineHotspot(state, id) {
  const lines = EXAMINE[id];
  if (!lines) return;
  const seen = state['examined_' + id] || 0;
  const [speaker, line] = lines[Math.min(seen, lines.length - 1)];
  state['examined_' + id] = seen + 1;
  say(state, speaker, line);
}

// The heart of the game: using an inventory item on a hotspot. Each
// success moves the story and changes what Marla says; each failure
// answers in story, and hints at what would work instead.
export function useItemOn(state, itemId, hotspotId) {
  const f = state.flags;
  if (itemId === 'hook' && hotspotId === 'barrel') {
    if (f.fishedThimble) {
      say(state, 'Pip', 'Nothing left in the barrel now but rainwater.');
      return;
    }
    f.fishedThimble = true;
    addItem(state, 'thimble');
    say(state, 'Pip', 'Got it! The hook catches on something silver — Marla\'s thimble, safe at last.');
    hint(state, 'Marla lost this thimble. She will want it back.');
    return;
  }
  if (itemId === 'thimble' && hotspotId === 'marla') {
    if (f.gaveThimble) {
      say(state, 'Marla', 'You already gave it back, dear. It is safe in my pocket now.');
      return;
    }
    f.gaveThimble = true;
    f.hasDryWick = true;
    removeItem(state, 'thimble');
    addItem(state, 'wick');
    say(state, 'Marla', 'My thimble! Oh, Pip — you fished it out of the barrel with your hook. I won\'t forget that.');
    hint(state, 'Marla gave you a dry wick. Fit it into the great lantern.');
    return;
  }
  if (itemId === 'biscuit' && hotspotId === 'cage') {
    if (f.mothCalmed) {
      say(state, 'Pip', 'Lumen already follows me. She is full of biscuits for one night.');
      return;
    }
    f.mothCalmed = true;
    state.moth.mode = 'follow';
    // The biscuit pouch still holds more — Lumen only needed one.
    say(state, 'Pip', 'Lumen sniffs the biscuit… and flutters out of her cage, straight to my shoulder!');
    hint(state, 'Lumen follows you now. Bring her to the great lantern.');
    return;
  }
  if (itemId === 'wick' && hotspotId === 'lantern') {
    if (f.wickFitted) {
      say(state, 'Pip', 'The dry wick is already fitted. It only needs a spark now.');
      return;
    }
    f.wickFitted = true;
    removeItem(state, 'wick');
    say(state, 'Pip', 'The dry wick slides into the lantern, snug and ready. It only needs a spark now.');
    hint(state, 'The lantern needs a spark. Lumen carries one — if she trusts you.');
    return;
  }
  const [speaker, line] = wrongUse(state, itemId, hotspotId);
  say(state, speaker, line);
}

// Clicking a hotspot with no item armed: walk over, then look or talk.
export function actOnHotspot(state, hotspot) {
  const f = state.flags;
  // The lantern, used bare-handed, is where the ending happens.
  if (hotspot.id === 'lantern' && f.wickFitted && f.mothCalmed && !f.lanternLit) {
    sendPipTo(state, hotspot.stand);
    state.pendingAction = { kind: 'light' };
    return;
  }
  if (hotspot.id === 'marla') {
    sendPipTo(state, hotspot.stand);
    state.pendingAction = { kind: 'talk' };
    return;
  }
  sendPipTo(state, hotspot.stand);
  state.pendingAction = { kind: 'examine', id: hotspot.id };
}

// Runs when Pip arrives at his walk target: do whatever was queued.
export function arrive(state) {
  const action = state.pendingAction;
  state.pendingAction = null;
  if (!action) return;
  if (action.kind === 'talk') talkToMarla(state);
  else if (action.kind === 'examine') examineHotspot(state, action.id);
  else if (action.kind === 'light') lightLantern(state);
  else if (action.kind === 'use') useItemOn(state, action.item, action.hotspot);
}

// Clicking a hotspot with an item armed: walk over, then use the item.
export function useOnHotspot(state, itemId, hotspot) {
  sendPipTo(state, hotspot.stand);
  state.pendingAction = { kind: 'use', item: itemId, hotspot: hotspot.id };
}

function lightLantern(state) {
  const f = state.flags;
  f.lanternLit = true;
  state.moth.mode = 'lantern';
  state.ending = true;
  say(state, 'Marla', 'Lumen — look! The spark caught! Pip, you lit the great lantern!');
  hint(state, 'Click anywhere to read how the night ends.');
}
