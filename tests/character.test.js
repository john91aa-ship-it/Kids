'use strict';

const assert = require('node:assert/strict');
const character = require('../src/character.js');

assert.equal(character.ageBand(2), 'young');
assert.equal(character.ageBand(5), 'middle');
assert.equal(character.ageBand(8), 'senior');
assert.notEqual(character.line('guide', 2, 0), character.line('guide', 8, 0));
assert.match(character.line('retry', 4, 1), /fout|controleer/i);
assert.match(character.line('success', 7, 0), /sterk/i);
assert.match(character.sprite('test-character'), /assets\/tante-chantal\.png/);
assert.match(character.sprite('test-character'), /<img/);
assert.doesNotMatch(character.sprite(), /🦊/);

console.log('Alle Tante Chantal-karaktertests zijn geslaagd.');
