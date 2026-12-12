'use strict';

const assert = require('node:assert/strict');
const petUI = require('../src/pet-ui.js');

assert.equal(petUI.mood({ food: 20, energy: 90, clean: 90, happy: 90 }), 'hungry');
assert.equal(petUI.mood({ food: 90, energy: 20, clean: 90, happy: 90 }), 'tired');
assert.equal(petUI.mood({ food: 90, energy: 90, clean: 20, happy: 90 }), 'grubby');
assert.equal(petUI.mood({ food: 90, energy: 90, clean: 90, happy: 90 }), 'happy');
assert.equal(petUI.mood({ food: 60, energy: 60, clean: 60, happy: 60 }), 'ready');

const mascot = petUI.mascot({ food: 90, energy: 90, clean: 90, happy: 90 });
assert.match(mascot, /<img/);
assert.match(mascot, /assets\/tante-chantal\.png/);
assert.match(mascot, /mood-happy/);
assert.match(mascot, /aria-label="Tante Chantal staat trots met haar gouden sleutel"/);
assert.doesNotMatch(mascot, /🦊/);

const fed = petUI.care({ food: 40, clean: 50, energy: 60, happy: 50, coins: 5 }, 'feed');
assert.equal(fed.ok, true);
assert.equal(fed.pet.food, 65);
assert.equal(fed.pet.happy, 54);
assert.equal(fed.pet.coins, 3);

const played = petUI.care({ food: 80, clean: 80, energy: 50, happy: 60, coins: 2 }, 'play');
assert.equal(played.pet.happy, 78);
assert.equal(played.pet.energy, 45);
assert.equal(played.pet.coins, 1);

const noCoins = petUI.care({ food: 40, clean: 80, energy: 80, happy: 60, coins: 0 }, 'feed');
assert.equal(noCoins.ok, false);
assert.equal(noCoins.reason, 'coins');
assert.equal(noCoins.pet.food, 40);

console.log('Alle huisdiertests zijn geslaagd.');
