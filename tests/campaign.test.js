'use strict';

const assert = require('node:assert/strict');
const campaign = require('../src/campaign.js');

assert.equal(campaign.CHAPTERS.length, 5);
assert.deepEqual(campaign.CHAPTERS.map(item => item.id), ['race3d', 'balloon', 'treasure', 'rocket', 'duel']);

const player = {};
assert.equal(campaign.step(player), 0);
assert.equal(campaign.canStart(player, 'race3d'), true);
assert.equal(campaign.canStart(player, 'balloon'), false);

for (const item of campaign.CHAPTERS) {
  const result = campaign.advance(player, item.id, 0.8);
  assert.equal(result.won, true);
  assert.equal(result.advanced, true);
}

assert.equal(campaign.step(player), 5);
assert.equal(player.campaignRewards.length, 5);
assert.equal(campaign.journeysCompleted(player), 1);
assert.equal(campaign.canStart(player, 'race3d'), true);
assert.equal(campaign.restart(player), true);
assert.equal(campaign.step(player), 0);
assert.equal(campaign.journeysCompleted(player), 1);
assert.equal(campaign.canStart(player, 'race3d'), true);
for (const item of campaign.CHAPTERS) campaign.advance(player, item.id, 0.8);
assert.equal(campaign.step(player), 5);
assert.equal(campaign.journeysCompleted(player), 2);
assert.equal(campaign.restart(player), true);
assert.equal(campaign.step(player), 0);
assert.equal(campaign.journeysCompleted(player), 2);
assert.equal(campaign.journeysCompleted({ campaignStep: 5 }), 1);
assert.equal(campaign.restart({ campaignStep: 2 }), false);
assert.equal(campaign.advance({ campaignStep: 0 }, 'race3d', 0.64).advanced, false);
assert.equal(campaign.learningGoal('clock', 4).core, 11);
assert.match(campaign.learningGoal('fraction', 6).label, /Breuken/);
assert.notEqual(campaign.chapterForGroup('balloon', 2).action, campaign.chapterForGroup('balloon', 8).action);

console.log('Alle campagnetests zijn geslaagd.');
