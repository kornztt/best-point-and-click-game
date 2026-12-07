// Story text for The Last Light of Emberwick: every line anyone says, and
// every description the game shows when Pip looks at something. Nothing
// here is copied from another game: Pip, Marla, Lumen and Emberwick are
// invented for this game.

// What Marla says when Pip talks to her. She remembers what Pip has done:
// the first matching branch wins, so her lines change as the story moves.
export function marlaLines(state) {
  const f = state.flags;
  if (f.lanternLit) {
    return [
      ['Marla', 'Look at it burn, Pip. The whole yard is gold again. You did that.'],
      ['Marla', 'Sixty years I have kept this light, and tonight it is yours as much as mine.'],
      ['Marla', 'Go on, then — the gate is open and the road home is lit. Mind the moths.'],
    ];
  }
  if (f.mothCalmed && f.wickFitted) {
    return [
      ['Marla', 'The wick is in and Lumen trusts you. Now — the lantern, Pip. Let her in.'],
      ['Marla', 'A glow-moth only sparks for someone she has chosen. She chose you.'],
    ];
  }
  if (f.mothCalmed) {
    return [
      ['Marla', 'Lumen follows you now! She never follows anyone. The biscuit worked, then.'],
      ['Marla', 'But the wick is still soaked through. Bring me a dry one and we can begin.'],
    ];
  }
  if (f.gaveThimble) {
    return [
      ['Marla', 'My thimble, back from the barrel! You fished it out with that hook of yours. I won\'t forget that, Pip.'],
      ['Marla', 'Here — a dry wick, kept in my apron since morning. Fit it in the lantern, then coax Lumen out of her cage.'],
      ['Marla', 'Lumen loves moth biscuits. Offer her one and she will follow you anywhere.'],
    ];
  }
  if (f.fishedThimble) {
    return [
      ['Marla', 'Is that my silver thimble? You found it in the barrel! Oh, Pip — bring it here.'],
    ];
  }
  if (f.metMarla) {
    return [
      ['Marla', 'The rain soaked the wick clean through. A wet wick will never catch, not even from Lumen.'],
      ['Marla', 'And my silver thimble — my good luck — is at the bottom of the rain barrel. Too deep for my old arm to reach.'],
      ['Marla', 'If you can fish it out, I will give you the dry wick I keep in my apron. Fair trade, eh?'],
    ];
  }
  return [
    ['Marla', 'Pip! There you are. The great lantern went dark in the rain, and dusk is coming on.'],
    ['Marla', 'The wick is soaked, and only Lumen — my glow-moth — carries a spark hot enough to wake it.'],
    ['Marla', 'But Lumen will not leave her cage for a stranger, and my silver thimble is lost in the rain barrel.'],
    ['Marla', 'Help an old lamplighter, and I will help you light the town. Start by looking around.'],
  ];
}

// Descriptions shown when Pip examines a hotspot with no item armed.
export const EXAMINE = {
  lantern: [
    ['Pip', 'The great lantern of Emberwick. Its glass is cold and its wick is soaked black.'],
    ['Pip', 'Sixty years it has burned over this yard. Tonight it is only iron and rain.'],
  ],
  marla: [
    ['Pip', 'Old Marla, lamplighter of Emberwick. She has kept this light since before I was born.'],
  ],
  barrel: [
    ['Pip', 'The rain barrel. Something silver glints at the bottom — too deep to reach by hand.'],
    ['Pip', 'Rainwater, rust, and a glint of silver. If only I had something long to fish with.'],
  ],
  bench: [
    ['Pip', 'Marla\'s workbench: oil rags, a brass oil can, and a coil of spare wick — all of it damp.'],
    ['Pip', 'Every wick on this bench is soaked. Only the one in Marla\'s apron stayed dry.'],
  ],
  cage: [
    ['Pip', 'Lumen\'s cage. The little glow-moth watches me with bright eyes, but she will not come out.'],
    ['Pip', 'A glow-moth only leaves her cage for someone she trusts. Or for a moth biscuit.'],
  ],
  gate: [
    ['Pip', 'The garden gate, locked until the lantern burns again. Beyond it, the dark road home.'],
    ['Pip', 'Marla locks the gate when the light goes out, so no one wanders the dark road alone.'],
  ],
};

// Lines for using the wrong thing in the wrong place: always a story
// answer, never a bare error.
export function wrongUse(state, itemId, hotspotId) {
  if (itemId === 'hook' && hotspotId === 'lantern') {
    return ['Pip', 'The lantern needs a wick and a spark, not a hook.'];
  }
  if (itemId === 'hook' && hotspotId === 'cage') {
    return ['Pip', 'No — Lumen is not a thing to hook. She needs a reason to come out.'];
  }
  if (itemId === 'biscuit' && hotspotId === 'barrel') {
    return ['Pip', 'A biscuit will not fish a thimble out of a barrel. It will only get soggy.'];
  }
  if (itemId === 'biscuit' && hotspotId === 'lantern') {
    return ['Pip', 'Lumen eats the biscuits, not the lantern.'];
  }
  if (itemId === 'thimble' && hotspotId !== 'marla') {
    return ['Pip', 'This thimble belongs to Marla. I should give it back to her.'];
  }
  if (itemId === 'wick' && hotspotId !== 'lantern') {
    return ['Pip', 'A dry wick is only useful inside the lantern.'];
  }
  return ['Pip', 'That will not work here.'];
}

// The opening line and the ending lines.
export const OPENING_LINE = 'The great lantern is dark, and dusk is coming on. Marla will know what to do.';
export const ENDING_LINES = [
  'The lantern catches — gold spills across the yard, up the wall, over the rooftops of Emberwick.',
  'Lumen dances in the light she made. Somewhere beyond the gate, the road home is lit again.',
  'THE END — thank you for playing The Last Light of Emberwick.',
];
