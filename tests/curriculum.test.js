'use strict';

const assert = require('node:assert/strict');
const config = require('../src/config.js');
const campaign = require('../src/campaign.js');
const questions = require('../src/questions.js');

for (let group = 2; group <= 8; group += 1) {
  const allowed = config.typesForGroup(group);
  assert.ok(allowed.length >= 8, `Groep ${group} heeft te weinig leerdoelen.`);
  assert.equal(new Set(allowed).size, allowed.length, `Groep ${group} heeft dubbele leerdoelen.`);

  Object.values(config.curriculumFor(group)).flat().forEach(type => {
    assert.ok(allowed.includes(type), `${type} staat in een avontuur van groep ${group}, maar niet in de groepsleerlijn.`);
  });

  allowed.forEach(type => {
    for (let run = 0; run < 300; run += 1) {
      const question = questions.makeQuestion(type, group);
      assert.deepEqual(questions.validateQuestion(question), [], `${type} is ongeldig voor groep ${group}.`);
    }
  });

  for (let adaptive = 1; adaptive <= 9; adaptive += 1) {
    for (const curve of [-1, 0, 1]) {
      const level = config.questionGroup(group, adaptive, curve);
      assert.ok(level <= group, `Adaptief niveau ${level} komt boven groep ${group}.`);
      assert.ok(level >= Math.max(2, group - 1), `Adaptief niveau ${level} zakt te ver onder groep ${group}.`);
    }
  }
}

assert.deepEqual(config.groupsForType('count'), [2]);
assert.deepEqual(config.groupsForType('scale'), [7, 8]);
assert.ok(config.typesForGroup(8).includes('tables'), 'Groep 8 moet de tafels kunnen onderhouden.');
assert.ok(config.typesForGroup(2).includes('clock'), 'Klokkijken moet bij groep 2 beginnen met hele en halve uren.');
assert.ok(!config.typesForGroup(2).includes('percent'), 'Procenten horen niet in groep 2.');

const group6Decimal = questions.makeQuestion('decimal', 6, { random: () => 0.4 });
const group7Decimal = questions.makeQuestion('decimal', 7, { random: () => 0.4 });
const group8Decimal = questions.makeQuestion('decimal', 8, { random: () => 0.4 });
assert.equal(group6Decimal.operation, 'add');
assert.equal(group7Decimal.operation, 'subtract');
assert.equal(group8Decimal.operation, 'multiply');

assert.equal(questions.makeQuestion('story', 3).operation, 'add');
assert.equal(questions.makeQuestion('story', 4).operation, 'multiply');
assert.equal(questions.makeQuestion('story', 8).operation, 'multiply-minus');
assert.equal(questions.makeQuestion('average', 7).values.length, 3);
assert.equal(questions.makeQuestion('average', 8).values.length, 4);
assert.equal(questions.makeQuestion('fraction', 4).numerator, 1);

assert.notEqual(campaign.chapterForGroup('duel', 2).action, campaign.chapterForGroup('duel', 8).action);
assert.match(campaign.chapterForGroup('race3d', 2).action, /tel|reken/i);
assert.match(campaign.chapterForGroup('race3d', 8).action, /analyseer|route/i);

console.log('Alle groeps- en curriculumtests zijn geslaagd.');
