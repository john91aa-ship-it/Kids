'use strict';

const assert = require('node:assert/strict');
const petUI = require('../src/pet-ui.js');

assert.equal(petUI.mood({ food: 20, energy: 90, clean: 90, happy: 90 }), 'hungry');
assert.equal(petUI.mood({ food: 90, energy: 20, clean: 90, happy: 90 }), 'tired');
assert.equal(petUI.mood({ food: 90, energy: 90, clean: 20, happy: 90 }), 'grubby');
assert.equal(petUI.mood({ food: 90, energy: 90, clean: 90, happy: 90 }), 'happy');
assert.equal(petUI.mood({ food: 60, energy: 60, clean: 60, happy: 60 }), 'ready');

const mascot = petUI.mascot({ food: 90, energy: 90, clean: 90, happy: 90 });
assert.match(mascot, /<svg/);
assert.match(mascot, /mood-happy/);
assert.match(mascot, /aria-label="Stephanie kijkt heel blij"/);
assert.match(mascot, /milo-heart/);

console.log('Alle huisdiertests zijn geslaagd.');
