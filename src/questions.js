/* © 2026 Jan Brink. Alle rechten voorbehouden. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenQuestions = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const TYPES = [
    'count', 'next', 'compare', 'plus', 'minus', 'split', 'tables', 'divide',
    'place', 'clock', 'money', 'story', 'fraction', 'measure', 'decimal',
    'percent', 'ratio', 'area', 'scale', 'average'
  ];

  const MAX_BY_GROUP = { 2: 10, 3: 20, 4: 100, 5: 1000, 6: 10000, 7: 100000, 8: 1000000 };

  function clampGroup(group) {
    return Math.max(2, Math.min(8, Number(group) || 2));
  }

  function randomInt(min, max, random = Math.random) {
    return Math.floor(random() * (max - min + 1)) + min;
  }

  function shuffle(values, random = Math.random) {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }

  function answerKey(value) {
    if (typeof value === 'number' && Number.isFinite(value)) return `number:${value}`;
    const text = String(value).trim();
    if (text !== '' && Number.isFinite(Number(text))) return `number:${Number(text)}`;
    return `text:${text}`;
  }

  function sameAnswer(left, right) {
    return answerKey(left) === answerKey(right);
  }

  function uniqueAnswers(values) {
    const seen = new Set();
    return values.filter(value => {
      const key = answerKey(value);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function answerChoices(question, size, random = Math.random) {
    const wanted = Math.max(2, Number(size) || 4);
    const answer = question.answer;
    let candidates = Array.isArray(question.choices) ? question.choices : [];

    if (!candidates.length && Number.isFinite(Number(answer))) {
      const number = Number(answer);
      const step = Math.max(1, Math.round(Math.max(2, Math.abs(number)) * 0.1));
      candidates = [number - step, number + step, number - 1, number + 1, number - step * 2, number + step * 2]
        .filter(value => value >= 0);
    }

    const distractors = uniqueAnswers(candidates)
      .filter(value => !sameAnswer(value, answer));

    if (Number.isFinite(Number(answer))) {
      let offset = 1;
      while (distractors.length < wanted - 1) {
        const candidate = Number(answer) + offset;
        if (!distractors.some(value => sameAnswer(value, candidate))) distractors.push(candidate);
        offset += 1;
      }
    }

    return shuffle([answer, ...shuffle(distractors, random).slice(0, wanted - 1)], random);
  }

  function clockPicture(hour, minutes) {
    const angleHour = (hour % 12) * 30 + minutes / 2;
    const angleMinute = minutes * 6;
    const numbers = Array.from({ length: 12 }, (_, index) => {
      const number = index + 1;
      const angle = number * 30 * Math.PI / 180;
      const x = 100 + 70 * Math.sin(angle);
      const y = 100 - 70 * Math.cos(angle) + 6;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="16" font-weight="800">${number}</text>`;
    }).join('');

    return `<svg viewBox="0 0 200 200" role="img" aria-label="Analoge klok die ${hour}:${String(minutes).padStart(2, '0')} aangeeft"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#3448b8" stroke-width="6"/>${numbers}<line x1="100" y1="100" x2="100" y2="52" stroke="#b23838" stroke-width="8" stroke-linecap="round" transform="rotate(${angleHour} 100 100)"/><line x1="100" y1="100" x2="100" y2="26" stroke="#2b65c7" stroke-width="5" stroke-linecap="round" transform="rotate(${angleMinute} 100 100)"/><circle cx="100" cy="100" r="7" fill="#17233f"/></svg>`;
  }

  function makeQuestion(type, group, options = {}) {
    const level = clampGroup(group);
    const random = options.random || Math.random;
    const rnd = (min, max) => randomInt(min, max, random);
    const max = MAX_BY_GROUP[level];
    let a;
    let b;
    let answer;
    let text;
    let hint;
    let picture = '';
    let choices = null;
    const details = {};

    if (type === 'count') {
      answer = rnd(1, 10);
      picture = '🐥 '.repeat(answer);
      text = 'Hoeveel kuikens zie je?';
      hint = 'Wijs ieder kuiken één keer aan terwijl je telt.';
    } else if (type === 'next') {
      a = rnd(0, max - 1);
      answer = a + 1;
      text = `Welk getal komt na ${a}?`;
      hint = `Begin bij ${a} en zet één stap vooruit.`;
    } else if (type === 'compare') {
      a = rnd(1, max);
      do b = rnd(1, max); while (a === b);
      answer = Math.max(a, b);
      text = `Welk getal is groter: ${a} of ${b}?`;
      hint = 'Kijk welk getal verder naar rechts staat op de getallenlijn.';
      choices = shuffle([a, b], random);
    } else if (type === 'plus') {
      a = rnd(1, Math.max(3, Math.floor(max / 2)));
      b = rnd(1, max - a);
      answer = a + b;
      text = `${a} + ${b} = ?`;
      hint = `Begin bij ${a} en tel ${b} stappen verder.`;
    } else if (type === 'minus') {
      a = rnd(2, max);
      b = rnd(1, a);
      answer = a - b;
      text = `${a} − ${b} = ?`;
      hint = `Begin bij ${a} en tel ${b} stappen terug.`;
    } else if (type === 'split') {
      a = rnd(4, max);
      b = rnd(1, a - 1);
      answer = a - b;
      text = `${a} = ${b} + ?`;
      hint = `Tel vanaf ${b} tot ${a}.`;
    } else if (type === 'tables') {
      a = Number(options.table) || rnd(1, 10);
      b = rnd(1, 10);
      answer = a * b;
      text = `${b} × ${a} = ?`;
      hint = `Maak ${b} groepjes van ${a}.`;
    } else if (type === 'divide') {
      b = rnd(1, 10);
      answer = rnd(1, 10);
      a = b * answer;
      text = `${a} : ${b} = ?`;
      hint = `Welke tafelsom met ${b} geeft ${a}?`;
    } else if (type === 'place') {
      const lower = level <= 4 ? 10 : 100;
      const upper = Math.max(lower, max - 1);
      a = rnd(lower, upper);
      answer = Math.floor(a / 10) % 10;
      text = `Welk cijfer staat op de tientallenplek in ${a}?`;
      hint = 'De tientallenplek is het tweede cijfer van rechts.';
    } else if (type === 'clock') {
      const minutes = level <= 3 ? [0, 30] : level === 4 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      const hour = rnd(1, 12);
      const minute = minutes[rnd(0, minutes.length - 1)];
      const prompts = ['Kijk goed naar de klok. Hoe laat is het nu?', 'Wat is de tijd nu?', 'Kun jij vertellen hoe laat het nu is?', 'De klok laat een tijd zien. Welke tijd is het?'];
      answer = `${hour}:${String(minute).padStart(2, '0')}`;
      text = prompts[rnd(0, prompts.length - 1)];
      picture = clockPicture(hour, minute);
      hint = 'Kijk eerst naar de korte wijzer voor het uur. Kijk daarna naar de lange wijzer voor de minuten.';
      const nextHour = hour === 12 ? 1 : hour + 1;
      choices = uniqueAnswers([answer, `${hour}:00`, `${hour}:30`, `${nextHour}:${String(minute).padStart(2, '0')}`]);
      while (choices.length < 4) {
        const candidate = `${rnd(1, 12)}:${String(minutes[rnd(0, minutes.length - 1)]).padStart(2, '0')}`;
        choices = uniqueAnswers([...choices, candidate]);
      }
      choices = answerChoices({ answer, choices }, 4, random);
      details.hour = hour;
      details.minutes = minute;
    } else if (type === 'money') {
      a = rnd(5, level === 3 ? 20 : 50);
      b = rnd(1, a);
      answer = a - b;
      text = `Je hebt €${a} en betaalt €${b}. Hoeveel euro houd je over?`;
      hint = `Trek ${b} af van ${a}.`;
    } else if (type === 'story') {
      a = rnd(2, Math.max(4, Math.floor(max / 2)));
      b = rnd(1, Math.max(2, Math.floor(max / 3)));
      answer = a + b;
      text = `Er spelen ${a} dieren in de tuin. Er komen ${b} dieren bij. Hoeveel dieren zijn er samen?`;
      hint = `Leg eerst ${a} blokjes neer en doe er ${b} bij.`;
    } else if (type === 'fraction') {
      const denominators = level === 4 ? [2, 4] : level === 5 ? [2, 4, 5, 10] : [2, 3, 4, 5, 8, 10];
      const denominator = denominators[rnd(0, denominators.length - 1)];
      const numerator = level <= 5 ? 1 : rnd(1, denominator - 1);
      const part = rnd(2, level <= 5 ? 10 : 15);
      a = part * denominator;
      b = denominator;
      answer = part * numerator;
      text = `Wat is ${numerator}/${denominator} van ${a}?`;
      hint = `Verdeel ${a} eerst over ${denominator} gelijke delen en neem daarvan ${numerator}.`;
      details.numerator = numerator;
    } else if (type === 'measure') {
      a = rnd(1, level >= 6 ? 25 : 12);
      answer = a * 100;
      text = `Hoeveel centimeter is ${a} meter?`;
      hint = 'Eén meter is 100 centimeter.';
    } else if (type === 'decimal') {
      a = rnd(10, 999) / 10;
      b = rnd(1, 99) / 10;
      answer = Number((a + b).toFixed(1));
      text = `${a.toLocaleString('nl-NL')} + ${b.toLocaleString('nl-NL')} = ?`;
      hint = 'Zet de komma’s onder elkaar en tel per plaats op.';
    } else if (type === 'percent') {
      a = [10, 20, 25, 50, 75][rnd(0, 4)];
      b = [20, 40, 60, 80, 100, 120, 200][rnd(0, 6)];
      answer = a * b / 100;
      text = `Wat is ${a}% van ${b}?`;
      hint = `Bereken eerst 10% of 25% van ${b}.`;
    } else if (type === 'ratio') {
      a = rnd(1, 5);
      b = rnd(2, 6);
      const factor = rnd(2, 8);
      answer = b * factor;
      text = `De verhouding is ${a} : ${b}. Als het eerste deel ${a * factor} is, hoe groot is het tweede deel?`;
      hint = `Beide delen worden ${factor} keer zo groot.`;
      details.factor = factor;
    } else if (type === 'area') {
      a = rnd(3, 20);
      b = rnd(2, 15);
      answer = a * b;
      text = `Een rechthoek is ${a} m lang en ${b} m breed. Wat is de oppervlakte in m²?`;
      hint = 'Vermenigvuldig de lengte met de breedte.';
    } else if (type === 'scale') {
      a = [100, 200, 500, 1000][rnd(0, 3)];
      b = rnd(2, 12);
      answer = a * b;
      text = `Op een kaart is 1 cm in werkelijkheid ${a} meter. Hoeveel meter is ${b} cm?`;
      hint = `Vermenigvuldig ${b} met ${a}.`;
    } else if (type === 'average') {
      const base = rnd(8, 30);
      const difference = rnd(1, Math.min(8, base));
      a = base - difference;
      b = base + difference;
      answer = base;
      text = `Wat is het gemiddelde van ${a}, ${base} en ${b}?`;
      hint = 'Tel de drie getallen op en deel door 3.';
      details.values = [a, base, b];
    } else {
      throw new Error(`Onbekend vraagtype: ${type}`);
    }

    if (!choices && Number.isFinite(answer) && ['count', 'next', 'compare', 'plus', 'minus', 'split', 'story'].includes(type)) {
      choices = answerChoices({ answer }, level === 2 ? 3 : 4, random);
    }

    return { type, group: level, text, answer, hint, picture, choices, max, a, b, ...details };
  }

  function validateQuestion(question) {
    const issues = [];
    const { type, answer, a, b } = question || {};
    if (!TYPES.includes(type)) issues.push('onbekend vraagtype');
    if (!question?.text) issues.push('vraagtekst ontbreekt');
    if (!question?.hint) issues.push('hint ontbreekt');
    if (answer === undefined || answer === null || answer === '') issues.push('antwoord ontbreekt');
    if (typeof answer === 'number' && !Number.isFinite(answer)) issues.push('antwoord is geen geldig getal');
    if (Array.isArray(question?.choices) && !question.choices.some(value => sameAnswer(value, answer))) issues.push('juiste antwoord ontbreekt in antwoordopties');
    if (Array.isArray(question?.choices) && uniqueAnswers(question.choices).length !== question.choices.length) issues.push('dubbele antwoordopties');

    const expected = {
      next: () => a + 1,
      compare: () => Math.max(a, b),
      plus: () => a + b,
      minus: () => a - b,
      split: () => a - b,
      tables: () => a * b,
      divide: () => a / b,
      place: () => Math.floor(a / 10) % 10,
      money: () => a - b,
      story: () => a + b,
      fraction: () => a / b * question.numerator,
      measure: () => a * 100,
      decimal: () => Number((a + b).toFixed(1)),
      percent: () => a * b / 100,
      ratio: () => b * question.factor,
      area: () => a * b,
      scale: () => a * b,
      average: () => question.values.reduce((sum, value) => sum + value, 0) / question.values.length
    }[type];

    if (expected && !sameAnswer(expected(), answer)) issues.push('antwoord past niet bij de vraag');
    if (type === 'minus' && answer < 0) issues.push('negatieve aftreksom buiten het leerdoel');
    if (type === 'divide' && a % b !== 0) issues.push('deelsom heeft een rest');
    if (type === 'clock' && (!/^([1-9]|1[0-2]):[0-5][0-9]$/.test(String(answer)) || !question.picture?.includes('Analoge klok'))) issues.push('klokvraag is ongeldig');
    return issues;
  }

  return {
    TYPES,
    MAX_BY_GROUP,
    answerChoices,
    answerKey,
    clockPicture,
    makeQuestion,
    sameAnswer,
    shuffle,
    uniqueAnswers,
    validateQuestion
  };
});
