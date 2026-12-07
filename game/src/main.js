// Boot and game loop for The Last Light of Emberwick. Fits the canvas to
// the window, seeds the drifting embers, applies ?shot= states, then runs
// the frame loop: walk, arrive, render.

import { VIEW_W, VIEW_H, freshState, makeRng, stepPip } from './state.js';
import { renderFrame } from './render.js';
import { wireInput } from './input.js';
import { applyShot } from './shots.js';
import { arrive } from './puzzles.js';
import { playLanternHum } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

let state = freshState();
let slots = [];

function seedEmbers() {
  const rng = makeRng(state.seed);
  state.embers = [];
  for (let i = 0; i < 26; i++) {
    state.embers.push({
      x: 60 + rng() * (VIEW_W - 120),
      y: 180 + rng() * 340,
      r: 1 + rng() * 2,
      phase: rng() * 6000,
    });
  }
  state.rng = rng;
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  const ox = (canvas.width - VIEW_W * scale) / 2;
  const oy = (canvas.height - VIEW_H * scale) / 2;
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
}

function resetNight() {
  state = freshState();
  seedEmbers();
  applyShot(state, new URLSearchParams(window.location.search));
  state.now = 0;
  last = performance.now();
}

function announce() {
  if (status) status.textContent = `${state.dialogue.speaker}: ${state.dialogue.line}`;
}

const params = new URLSearchParams(window.location.search);
applyShot(state, params);
seedEmbers();

wireInput(canvas, () => state, () => slots, () => {
  // First gesture: nothing extra needed; audio starts in the input layer.
});

window.addEventListener('resize', resize);
resize();

let last = performance.now();
let announcedLine = '';

function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  state.now += dt;

  // Restart the night after the ending, on the next click.
  if (state.restartRequested) {
    state.restartRequested = false;
    resetNight();
  }

  const wasWalking = state.pip.walking;
  stepPip(state, dt);
  if (wasWalking && !state.pip.walking) arrive(state);

  // The lantern's hum starts the moment it catches.
  if (state.flags.lanternLit && !state.humStarted) {
    state.humStarted = true;
    playLanternHum();
  }

  slots = renderFrame(ctx, state);

  const line = state.dialogue.speaker + state.dialogue.line;
  if (line !== announcedLine) {
    announcedLine = line;
    announce();
  }
  requestAnimationFrame(frame);
}

// Clicking anywhere once the ending shows restarts the night.
canvas.addEventListener('pointerdown', () => {
  if (state.ending) state.restartRequested = true;
});

requestAnimationFrame(frame);

// Test hook: the probe and the screenshot runner read the live state.
window.__emberwick = {
  get state() { return state; },
};
