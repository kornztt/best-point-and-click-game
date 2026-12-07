// Screenshot states: ?shot=start|talk|puzzle|finale (with ?seed=) puts the
// game into a fixed, deterministic moment so each screenshot is a real
// render of the game's own code. Every shot keeps the painted scene, the
// characters, three or more glowing hotspots, a dialogue line, and the
// inventory strip with two objects in it.

import { say } from './state.js';

export function applyShot(state, params) {
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '7');
  state.seed = Number.isFinite(seed) ? seed : 7;
  if (!shot) return;
  if (shot === 'start') {
    // The opening: exactly as a new player finds it.
    state.pip.x = 220;
    say(state, 'Pip', 'The great lantern is dark, and dusk is coming on. Marla will know what to do.');
  } else if (shot === 'talk') {
    // Mid-conversation: Pip has reached Marla and she is telling her story.
    state.flags.metMarla = true;
    state.flags.knowsWick = true;
    state.pip.x = 780;
    state.pip.facing = 1;
    say(state, 'Marla', 'The rain soaked the wick clean through. A wet wick will never catch, not even from Lumen.');
  } else if (shot === 'puzzle') {
    // Mid-puzzle: the thimble is found and returned, the dry wick is in hand.
    state.flags.metMarla = true;
    state.flags.knowsWick = true;
    state.flags.fishedThimble = true;
    state.flags.gaveThimble = true;
    state.flags.hasDryWick = true;
    state.inventory = ['hook', 'biscuit', 'wick'];
    state.pip.x = 430;
    state.pip.facing = 1;
    say(state, 'Marla', 'Here — a dry wick, kept in my apron since morning. Fit it in the lantern, then coax Lumen out of her cage.');
  } else if (shot === 'finale') {
    // The lantern burns: wick fitted, Lumen dancing in the light she made.
    state.flags.metMarla = true;
    state.flags.knowsWick = true;
    state.flags.fishedThimble = true;
    state.flags.gaveThimble = true;
    state.flags.hasDryWick = true;
    state.flags.wickFitted = true;
    state.flags.mothCalmed = true;
    state.flags.lanternLit = true;
    state.moth.mode = 'lantern';
    state.inventory = ['hook', 'biscuit'];
    state.pip.x = 640;
    state.pip.facing = 1;
    say(state, 'Marla', 'Lumen — look! The spark caught! Pip, you lit the great lantern!');
  }
}
