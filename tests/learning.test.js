'use strict';

const assert = require('node:assert/strict');
const config = require('../src/config.js');
const learning = require('../src/learning.js');
const gameplay = require('../src/gameplay.js');

assert.deepEqual(config.MISSION_ORDER, ['race', 'forest', 'shop', 'river', 'clock', 'rescue']);
assert.deepEqual(config.curriculumFor(2).race, ['count', 'next']);
assert.ok(config.curriculumFor(5).rescue.includes('fraction'));
assert.ok(config.curriculumFor(6).rescue.includes('percent'));
assert.ok(config.curriculumFor(7).rescue.includes('scale'));
assert.ok(config.curriculumFor(8).rescue.includes('average'));
assert.equal(config.learningGoalFor('clock', 4).coreGoal, 11);
assert.match(config.learningGoalFor('fraction', 6).label, /Breuken/);
assert.match(config.learningGoalFor('story', 3).level, /concreet materiaal/);

const plusSteps = learning.stepsFor('plus', { a: 4, b: 3, hint: '' });
assert.equal(plusSteps[0], 'Zet je vinger op 4.');
assert.equal(learning.stepsFor('plus', { a: 2, b: 9 })[0], 'Zet je vinger op 9.');
assert.ok(plusSteps.every(step => !step.includes('7')));
assert.equal(learning.phaseFor(0, 6), 'Samen ontdekken');
assert.equal(learning.phaseFor(5, 6), 'Reddingsproef');

const river = gameplay.missionProgress('river', 2, 6);
assert.match(river.label, /brugplank/);
assert.match(gameplay.successMessage('shop'), /winkelmand/);
assert.match(gameplay.successMessage('race3d'), /poort/);
assert.match(gameplay.successMessage('balloon'), /wind/);
assert.match(gameplay.successMessage('treasure'), /zandvak/);
assert.match(gameplay.successMessage('rocket'), /brandstofcel/);
assert.match(gameplay.successMessage('duel'), /schaduwsteen/);

console.log('Alle leertests zijn geslaagd.');
