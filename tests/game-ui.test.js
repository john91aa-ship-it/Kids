'use strict';

const assert = require('node:assert/strict');
const gameUI = require('../src/game-ui.js');

assert.deepEqual(Object.keys(gameUI.MODES), ['race3d', 'balloon', 'treasure', 'rocket', 'duel']);
for (const id of Object.keys(gameUI.MODES)) {
  assert.ok(gameUI.mode(id).prompt.length > 10);
  assert.match(gameUI.answerLabel(id, 12), /12/);
}
assert.equal(gameUI.mode('onbekend').prompt, 'Kies het juiste antwoord');

console.log('Alle spelinterface-tests zijn geslaagd.');
