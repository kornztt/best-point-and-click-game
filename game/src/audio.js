// Sound: every note and noise in the game is synthesized with WebAudio —
// no audio files, no network. A soft music-box loop, a click, a chime for
// solved puzzles, and a low lantern hum once the light burns.

let ctx = null;
let musicTimer = null;
let humNodes = null;

function ensureContext() {
  if (ctx) return ctx;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  ctx = new AudioContext();
  return ctx;
}

// Start audio on the first gesture (browsers require one). Safe to call
// repeatedly; it only starts once.
export function startAudio() {
  const ac = ensureContext();
  if (!ac) return;
  if (ac.state === 'suspended') ac.resume();
  if (!musicTimer) startMusicBox(ac);
}

function note(ac, freq, when, dur, gainValue, type) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(gainValue, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

// A slow music-box loop on a pentatonic scale: C D E G A across two
// octaves, one gentle phrase every few seconds.
const PHRASE = [
  [523.25, 0], [587.33, 0.5], [659.25, 1.0], [783.99, 1.5],
  [659.25, 2.0], [587.33, 2.5], [523.25, 3.0], [392.0, 3.5],
];
const PHRASE_LEN = 8;

function startMusicBox(ac) {
  let step = 0;
  const tick = () => {
    if (!ctx) return;
    const now = ac.currentTime;
    const [freq] = PHRASE[step % PHRASE.length];
    note(ac, freq, now, 2.2, 0.045, 'sine');
    note(ac, freq * 2, now, 1.2, 0.012, 'triangle');
    step++;
    musicTimer = window.setTimeout(tick, (PHRASE_LEN / PHRASE.length) * 500);
  };
  tick();
}

export function playClick() {
  const ac = ensureContext();
  if (!ac || ac.state !== 'running') return;
  note(ac, 880, ac.currentTime, 0.12, 0.05, 'triangle');
}

export function playPickup() {
  const ac = ensureContext();
  if (!ac || ac.state !== 'running') return;
  const now = ac.currentTime;
  note(ac, 659.25, now, 0.25, 0.06, 'sine');
  note(ac, 987.77, now + 0.09, 0.35, 0.06, 'sine');
}

export function playSuccess() {
  const ac = ensureContext();
  if (!ac || ac.state !== 'running') return;
  const now = ac.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(ac, f, now + i * 0.11, 0.6, 0.07, 'sine'));
}

// The lantern's warm hum: two low oscillators and a soft filtered noise,
// started once when the light catches.
export function playLanternHum() {
  const ac = ensureContext();
  if (!ac || humNodes) return;
  const osc1 = ac.createOscillator();
  const osc2 = ac.createOscillator();
  const gain = ac.createGain();
  osc1.type = 'sine';
  osc2.type = 'triangle';
  osc1.frequency.value = 110;
  osc2.frequency.value = 165;
  gain.gain.value = 0.035;
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ac.destination);
  osc1.start();
  osc2.start();
  humNodes = { osc1, osc2, gain };
}

export function stopAudio() {
  if (musicTimer) { window.clearTimeout(musicTimer); musicTimer = null; }
  if (humNodes) {
    try { humNodes.osc1.stop(); humNodes.osc2.stop(); } catch (e) { /* already stopped */ }
    humNodes = null;
  }
}
