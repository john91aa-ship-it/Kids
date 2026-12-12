'use strict';

const assert = require('node:assert/strict');
const config = require('../src/config.js');
const questions = require('../src/questions.js');
const learning = require('../src/learning.js');

const curriculumTypes = new Set(
  Object.values(config.CURRICULA)
    .flatMap(missions => Object.values(missions).flat())
);

assert.deepEqual(
  [...curriculumTypes].sort(),
  [...questions.TYPES].sort(),
  'Ieder vraagtype uit het curriculum moet een generator hebben.'
);

for (let group = 2; group <= 8; group += 1) {
  for (const type of questions.TYPES) {
    for (let run = 0; run < 250; run += 1) {
      const question = questions.makeQuestion(type, group);
      const issues = questions.validateQuestion(question);
      assert.deepEqual(issues, [], `Ongeldige ${type}-vraag voor groep ${group}: ${issues.join(', ')}`);

      const hints = learning.stepsFor(type, question);
      assert.ok(hints.length >= 3, `${type} moet minimaal drie hulpstappen hebben.`);
      assert.ok(hints.every(step => step && !/undefined|NaN/.test(step)), `${type} heeft een ongeldige hulpstap.`);

      if (question.choices) {
        assert.ok(
          question.choices.some(value => questions.sameAnswer(value, question.answer)),
          `Het juiste antwoord ontbreekt bij ${type} voor groep ${group}.`
        );
      }

      for (const size of [3, 4]) {
        const choices = questions.answerChoices(question, size);
        assert.equal(choices.length, size, `${type} moet ${size} unieke antwoordopties krijgen.`);
        assert.equal(new Set(choices.map(questions.answerKey)).size, size, `${type} heeft dubbele antwoordopties.`);
        assert.ok(
          choices.some(value => questions.sameAnswer(value, question.answer)),
          `Het juiste antwoord ging verloren bij het inkorten van ${type}-opties.`
        );
      }
    }
  }
}

for (let table = 1; table <= 10; table += 1) {
  for (let factor = 1; factor <= 10; factor += 1) {
    const sequence = [((factor - 1) + 0.01) / 10];
    const question = questions.makeQuestion('tables', 4, {
      table,
      random: () => sequence[0]
    });
    assert.equal(question.a, table);
    assert.equal(question.answer, question.a * question.b);
    assert.ok(questions.answerChoices(question, 4).some(value => value === question.answer));
  }
}

const nineTimesOne = questions.makeQuestion('tables', 4, { table: 9, random: () => 0 });
assert.equal(nineTimesOne.text, '1 × 9 = ?');
assert.equal(nineTimesOne.answer, 9);
assert.ok(questions.answerChoices(nineTimesOne, 4, () => 0.99).includes(9));

const oneTimesNine = questions.makeQuestion('tables', 4, { table: 1, random: () => 0.89 });
assert.equal(oneTimesNine.text, '9 × 1 = ?');
assert.equal(oneTimesNine.answer, 9);
assert.ok(questions.answerChoices(oneTimesNine, 3, () => 0.99).includes(9));

for (let run = 0; run < 5000; run += 1) {
  const question = questions.makeQuestion('tables', 4, { table: 9 });
  assert.ok(questions.answerChoices(question, 3).includes(question.answer));
  assert.ok(questions.answerChoices(question, 4).includes(question.answer));
}

const placeValue = questions.makeQuestion('place', 4, { random: () => 0 });
assert.equal(placeValue.a, 10);
assert.equal(placeValue.answer, 1);

console.log('Alle vraag- en antwoordtests zijn geslaagd.');
