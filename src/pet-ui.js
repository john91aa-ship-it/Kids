/* © 2026 Jan Brink. Alle rechten voorbehouden. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenPetUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STATES = {
    hungry: { title: 'Ons plan mist een bouwsteen', message: 'Pak een rekensteen. Eén goede stap maakt het plan sterker.', label: 'Tante Chantal houdt haar bouwplan klaar' },
    tired: { title: 'Tijd voor een denkpauze', message: 'Even rustig ademhalen. Daarna kiezen we samen de volgende stap.', label: 'Tante Chantal neemt een rustige denkpauze' },
    grubby: { title: 'Het bouwplan kan scherper', message: 'We bekijken wat al klopt en verbeteren daarna precies één stap.', label: 'Tante Chantal bekijkt het bouwplan' },
    happy: { title: 'Tante Chantal ziet jouw groei!', message: 'Jij durft te proberen. Daar begint iedere sterke oplossing mee.', label: 'Tante Chantal staat trots met haar gouden sleutel' },
    ready: { title: 'Klaar om te bouwen', message: 'Geef een high-five of kies samen een slimme volgende stap.', label: 'Tante Chantal staat klaar met haar bouwplan' }
  };

  const CARE = {
    pet: { icon: '🙌', title: 'High-five!', message: 'Jij probeert het gewoon. Dat is echte rekenmoed!', sound: 'High five! Jij durft te proberen.', cost: 0, change: { happy: 5 } },
    feed: { icon: '🧱', title: 'Een sterke rekensteen', message: 'Mooi! Met deze stap wordt ons plan steviger.', sound: 'Dat is een sterke rekensteen!', cost: 2, change: { food: 25, happy: 4 } },
    wash: { icon: '🗺️', title: 'Bouwplan bekeken', message: 'We weten wat al klopt en wat de volgende stap wordt.', sound: 'Eerst het plan, dan de sleutel.', cost: 2, change: { clean: 30, happy: 3 } },
    sleep: { icon: '🌤️', title: 'Denkpauze genomen', message: 'Je hoofd is weer fris. Nu kunnen we slim verder.', sound: 'Rustig denken helpt je verder.', cost: 2, change: { energy: 35, happy: 3 } },
    play: { icon: '🔑', title: 'Sleutelmissie!', message: 'Samen zoeken we de stap die de volgende deur opent.', sound: 'Klaar voor de sleutelmissie!', cost: 1, change: { happy: 18, energy: -5 } }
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

  function mascot(pet = {}, options = {}) {
    const state = status(pet);
    const variant = options.variant === 'hero' ? 'hero' : 'room';
    return `<div class="milo-pet milo-pet--${variant} mood-${state.id}" role="img" aria-label="${state.label}">
      <img class="chantal-sprite" src="./assets/tante-chantal.png" alt="" draggable="false">
    </div>`;
  }

  return { STATES, CARE, mood, status, care, mascot };
});
