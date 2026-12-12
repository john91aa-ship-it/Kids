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
    place: q => [`Lees ${q.a} van rechts naar links.`, 'Het eerste cijfer is van de eenheden.', 'Het tweede cijfer is van de tientallen.'],
    money: q => [`Leg €${q.a} klaar.`, `Haal €${q.b} weg.`, `Tel het geld dat overblijft.`],
    clock: () => ['De korte wijzer vertelt het uur.', 'De lange wijzer vertelt de minuten.', 'Lees ze in die volgorde.'],
    story: q => q.operation === 'multiply'
      ? [`Er zijn ${q.a} gelijke manden.`, `In elke mand zitten ${q.b} appels.`, `Bereken ${q.a} × ${q.b}.`]
      : q.operation === 'multiply-minus'
        ? [`Bereken eerst ${q.a} × ${q.b}.`, `Daarna worden ${q.used} kaarten gebruikt.`, `Trek ${q.used} van het totaal af.`]
        : [`Leg eerst ${q.a} neer.`, `Leg er ${q.b} naast.`, `Tel nu alles één keer.`],
    fraction: q => [`Verdeel ${q.a} in ${q.b} gelijke delen.`, `Bereken eerst hoeveel 1/${q.b} is.`, `Neem daarvan ${q.numerator} ${q.numerator === 1 ? 'deel' : 'delen'}.`],
    measure: q => ['Eén meter is 100 centimeter.', `Je hebt ${q.a} meter.`, `Vermenigvuldig ${q.a} met 100.`],
    decimal: q => q.operation === 'subtract'
      ? ['Zet de komma’s precies onder elkaar.', 'Trek van rechts naar links af.', 'Controleer of de komma op dezelfde plek blijft.']
      : q.operation === 'multiply'
        ? ['Reken eerst alsof er geen komma staat.', `Vermenigvuldig daarna met ${q.b}.`, 'Plaats de komma terug en schat of je antwoord past.']
        : ['Zet de komma’s precies onder elkaar.', 'Tel eerst de tienden op.', 'Tel daarna de hele getallen en controleer de komma.'],
    percent: q => [`${q.a}% betekent ${q.a} van elke 100.`, `Bereken eerst 10% of 1%.`, 'Bouw daarmee het gevraagde percentage op.'],
    ratio: q => [`Lees de verhouding ${q.a} op ${q.b}.`, 'Zoek hoeveel keer de hoeveelheid verandert.', 'Vermenigvuldig beide delen met hetzelfde getal.'],
    area: q => [`De lengte is ${q.a}.`, `De breedte is ${q.b}.`, 'Oppervlakte = lengte × breedte.'],
    scale: q => [`Lees hoeveel 1 cm in het echt is.`, 'Meet of gebruik de lengte op de kaart.', 'Vermenigvuldig met het schaalgetal.'],
    average: q => ['Tel alle waarden bij elkaar op.', 'Tel hoeveel waarden er zijn.', 'Deel de som door dat aantal.']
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
