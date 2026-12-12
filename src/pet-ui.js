/* © 2026 Jan Brink. Alle rechten voorbehouden. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenPetUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STATES = {
    hungry: { title: 'Tante Chantal heeft trek', message: 'Geef mij een appel, dan kan ik weer mee op avontuur!', label: 'Tante Chantal kijkt hongerig' },
    tired: { title: 'Tante Chantal is moe', message: 'Een dutje geeft mij weer energie.', label: 'Tante Chantal kijkt slaperig' },
    grubby: { title: 'Tante Chantal wil in bad', message: 'Na het wassen glanst mijn vacht weer.', label: 'Tante Chantal wil graag gewassen worden' },
    happy: { title: 'Tante Chantal is blij!', message: 'Zullen we samen spelen en Lumi helpen?', label: 'Tante Chantal kijkt heel blij' },
    ready: { title: 'Tante Chantal staat klaar', message: 'Aai mij of kies wat we samen gaan doen.', label: 'Tante Chantal kijkt vriendelijk' }
  };

  const CARE = {
    pet: { icon: '💛', title: 'Dat is lief!', message: 'Nog een aai, alsjeblieft!', sound: 'Dat vind ik lief!', cost: 0, change: { happy: 5 } },
    feed: { icon: '🍎', title: 'Hap, knabbel, knars!', message: 'Wat een lekkere appel. Mijn buikje is weer blij!', sound: 'Mmm, lekker!', cost: 2, change: { food: 25, happy: 4 } },
    wash: { icon: '🫧', title: 'Spetter, spatter!', message: 'Mijn vacht glanst weer helemaal.', sound: 'Ik ben weer helemaal schoon!', cost: 2, change: { clean: 30, happy: 3 } },
    sleep: { icon: '🌙', title: 'Even uitrusten…', message: 'Slaap lekker. Straks kan ik weer op avontuur!', sound: 'Welterusten!', cost: 2, change: { energy: 35, happy: 3 } },
    play: { icon: '🪶', title: 'Vang de veer!', message: 'Hihi, nog een keer! Samen spelen is leuk.', sound: 'Kom, we gaan spelen!', cost: 1, change: { happy: 18, energy: -5 } }
  };

  function value(number, fallback = 70) {
    const parsed = Number(number);
    return Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : fallback;
  }

  function mood(pet = {}) {
    if (value(pet.food) < 40) return 'hungry';
    if (value(pet.energy) < 40) return 'tired';
    if (value(pet.clean) < 40) return 'grubby';
    if (value(pet.happy) > 70) return 'happy';
    return 'ready';
  }

  function status(pet = {}) {
    const id = mood(pet);
    return { id, ...STATES[id] };
  }

  function care(pet = {}, action = 'pet') {
    const config = CARE[action];
    const current = {
      ...pet,
      food: value(pet.food, 80),
      clean: value(pet.clean, 80),
      energy: value(pet.energy, 80),
      happy: value(pet.happy, 80),
      coins: Math.max(0, Math.floor(Number(pet.coins) || 0))
    };
    if (!config) return { ok: false, reason: 'unknown', pet: current };
    if (current.coins < config.cost) return { ok: false, reason: 'coins', pet: current, ...config };
    const next = { ...current, coins: current.coins - config.cost };
    Object.entries(config.change).forEach(([key, amount]) => {
      next[key] = value(next[key] + amount, 80);
    });
    return { ok: true, pet: next, action, ...config };
  }

  function expression(id) {
    if (id === 'tired') return '<path d="M72 99q9 7 18 0M130 99q9 7 18 0" class="milo-eye-line"/><path d="M103 125q8-5 16 0" class="milo-mouth"/>';
    if (id === 'hungry') return '<circle cx="81" cy="99" r="7" class="milo-eye"/><circle cx="139" cy="99" r="7" class="milo-eye"/><circle cx="110" cy="125" r="7" class="milo-mouth-fill"/>';
    if (id === 'grubby') return '<circle cx="81" cy="99" r="7" class="milo-eye"/><circle cx="139" cy="99" r="7" class="milo-eye"/><path d="M101 127q9-5 18 0" class="milo-mouth"/>';
    return '<path d="M72 98q9-10 18 0M130 98q9-10 18 0" class="milo-eye-line"/><path d="M99 122q11 13 22 0" class="milo-mouth"/>';
  }

  function mascot(pet = {}, options = {}) {
    const state = status(pet);
    const variant = options.variant === 'hero' ? 'hero' : 'room';
    return `<div class="milo-pet milo-pet--${variant} mood-${state.id}" role="img" aria-label="${state.label}">
      <svg class="milo-svg" viewBox="0 0 220 220" aria-hidden="true" focusable="false">
        <ellipse class="milo-shadow" cx="110" cy="204" rx="68" ry="11"/>
        <g class="milo-tail"><path class="milo-orange" d="M155 167c47-5 52-47 31-58-11-6-20 1-16 11 8 21-4 30-28 32z"/><path class="milo-cream" d="M184 109c11 5 15 18 10 29-8-4-15-10-20-17-4-7 1-15 10-12z"/></g>
        <ellipse class="milo-orange" cx="110" cy="166" rx="51" ry="43"/>
        <ellipse class="milo-cream" cx="110" cy="171" rx="27" ry="31"/>
        <ellipse class="milo-orange" cx="77" cy="199" rx="23" ry="10"/><ellipse class="milo-orange" cx="143" cy="199" rx="23" ry="10"/>
        <g class="milo-head">
          <path class="milo-orange" d="M61 79 66 28l36 31c6-2 12-2 17 0l35-31 6 52c10 12 14 27 10 43-7 30-30 47-60 47s-53-17-60-47c-4-16 1-32 11-44z"/>
          <path class="milo-ear" d="m72 44 21 20-25 9zM148 44l-21 20 25 9z"/>
          <path class="milo-cream" d="M64 113c10-7 24-5 35 6l11 12 11-12c11-11 25-13 35-6-3 29-20 46-46 46s-43-17-46-46z"/>
          ${expression(state.id)}
          <path class="milo-nose" d="m103 113 7-5 7 5-7 7z"/>
          <circle class="milo-cheek" cx="72" cy="122" r="7"/><circle class="milo-cheek" cx="148" cy="122" r="7"/>
          ${state.id === 'grubby' ? '<circle class="milo-mud" cx="148" cy="86" r="6"/><circle class="milo-mud" cx="158" cy="96" r="4"/>' : ''}
        </g>
        <path class="milo-collar" d="M75 153q35 18 70 0l-3 13q-32 17-64 0z"/>
        <circle class="milo-tag" cx="110" cy="169" r="10"/><path class="milo-tag-star" d="m110 162 2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z"/>
        <g class="milo-paws"><ellipse class="milo-orange" cx="75" cy="172" rx="17" ry="11"/><ellipse class="milo-orange" cx="145" cy="172" rx="17" ry="11"/></g>
        ${state.id === 'happy' ? '<g class="milo-heart"><path d="M176 66c-12-10-26 7 0 25 26-18 12-35 0-25z"/></g>' : ''}
        ${state.id === 'tired' ? '<g class="milo-sleep"><text x="169" y="76">Z</text><text x="187" y="52">z</text></g>' : ''}
      </svg>
    </div>`;
  }

  return { STATES, CARE, mood, status, care, mascot };
});
