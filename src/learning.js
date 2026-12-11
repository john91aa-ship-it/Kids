(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenLearning = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const HINTS = {
    count: q => [`Wijs elk plaatje één keer aan.`, `Tel hardop zonder iets over te slaan.`, `Kies het getal waarop je eindigt.`],
    next: q => [`Zoek ${q.a} op de getallenlijn.`, `Ga precies één plek naar rechts.`, `Kies het getal waar je landt.`],
    compare: q => [`Bekijk ${q.a} en ${q.b}.`, `Het getal dat verder rechts staat is groter.`, `Kies dat grootste getal.`],
    plus: q => {
      const start = Math.max(q.a, q.b);
      const jumps = Math.min(q.a, q.b);
      return [
        `Zet je vinger op ${start}.`,
        `Spring ${jumps} ${jumps === 1 ? 'stap' : 'stappen'} vooruit.`,
        `Noem de getallen hardop en kies waar je landt.`
      ];
    },
    minus: q => [`Begin met ${q.a}.`, `Streep er ${q.b} weg.`, `Tel alleen wat niet is weggestreept.`],
    split: q => [`Je wilt samen ${q.a}.`, `Eén deel is al ${q.b}.`, `Tel vanaf ${q.b} door tot ${q.a}.`],
    tables: q => [`Maak ${q.b} gelijke groepjes.`, `Leg in elk groepje ${q.a}.`, `Tel per groepje verder.`],
    divide: q => [`Verdeel ${q.a} eerlijk.`, `Gebruik ${q.b} gelijke vakken.`, `Tel hoeveel ieder vak krijgt.`],
    money: q => [`Leg €${q.a} klaar.`, `Haal €${q.b} weg.`, `Tel het geld dat overblijft.`],
    clock: () => ['De korte wijzer vertelt het uur.', 'De lange wijzer vertelt de minuten.', 'Lees ze in die volgorde.'],
    story: q => [`Leg eerst ${q.a} neer.`, `Leg er ${q.b} naast.`, `Tel nu alles één keer.`]
  };

  function stepsFor(type, question) {
    const make = HINTS[type] || (() => [question.hint, 'Werk één stap tegelijk.', 'Controleer je keuze.']);
    return make(question).filter(Boolean);
  }

  function phaseFor(index, total) {
    if (index < 2) return 'Samen ontdekken';
    if (index < Math.max(3, total - 2)) return 'Zelf oefenen';
    return 'Reddingsproef';
  }

  function shouldOfferChoices(type, group) {
    return group <= 3 && ['count', 'next', 'compare', 'plus', 'minus', 'split', 'story'].includes(type);
  }

  return { stepsFor, phaseFor, shouldOfferChoices };
});
