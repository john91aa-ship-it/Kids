/* © 2026 Jan Brink. Alle rechten voorbehouden. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TanteChantalCharacter = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ASSET_PATH = './assets/tante-chantal.png';
  const LINES = {
    welcome: {
      young: [
        'Hoi! Ik ben Tante Chantal. We bouwen jouw rekenkracht, stapje voor stapje.',
        'Klaar voor een avontuur? Jij rekent, ik help je met een slim plan.'
      ],
      middle: [
        'Hoi! Ik ben Tante Chantal. Van een grote droom maken we samen een slim stappenplan.',
        'Elke sterke oplossing begint met één goede stap. Welke stap kies jij?'
      ],
      senior: [
        'Hoi! Ik ben Tante Chantal. Ik maak van lastige doelen een haalbaar plan — dat gaan wij met rekenen ook doen.',
        'Jij hoeft het niet meteen te weten. Een goede aanpak brengt je verder dan gokken.'
      ]
    },
    guide: {
      young: [
        'Kijk rustig. Wat weet je al? Kies daarna jouw volgende stap.',
        'We bouwen het antwoord met kleine stapjes. Begin bij wat je ziet.'
      ],
      middle: [
        'Eerst het plan, dan de sleutel. Wat weet je al en wat zoek je nog?',
        'Kies een handige rekenstap. Controleer daarna of je antwoord past.'
      ],
      senior: [
        'Maak eerst een plan: welke informatie heb je en welke bewerking past daarbij?',
        'Werk slim, niet gehaast. Schat eerst en controleer daarna je uitkomst.'
      ]
    },
    retry: {
      young: [
        'Bijna! Foutjes zijn oefenstapjes. We proberen er samen nog één.',
        'Goed dat je het probeert. Kijk nog eens naar de eerste stap.'
      ],
      middle: [
        'Nog niet, maar je bent aan het bouwen. Zoek de stap waar het anders ging.',
        'Een fout vertelt ons waar we moeten kijken. Controleer één stap tegelijk.'
      ],
      senior: [
        'Dat antwoord past nog niet. Gebruik de fout als aanwijzing en controleer je aanpak.',
        'Sterke rekenaars verbeteren hun plan. Zoek het kantelpunt en probeer opnieuw.'
      ]
    },
    success: {
      young: [
        'Yes! Jij hebt zelf een sterke rekensteen gelegd!',
        'Knap gebouwd! Jouw plan bracht je bij het antwoord.'
      ],
      middle: [
        'Sterk gerekend! Je koos een slimme stap en maakte hem af.',
        'Mooi werk! Jouw aanpak opent de volgende deur.'
      ],
      senior: [
        'Sterk aangepakt. Je oplossing klopt en je strategie werkt.',
        'Goed onderbouwd! Met zo’n plan kun je ook een moeilijker probleem aan.'
      ]
    }
  };

  function ageBand(group) {
    const level = Number(group) || 2;
    if (level <= 3) return 'young';
    if (level <= 5) return 'middle';
    return 'senior';
  }

  function line(moment, group, index = 0) {
    const choices = LINES[moment]?.[ageBand(group)] || LINES.guide.young;
    const position = Math.abs(Number(index) || 0) % choices.length;
    return choices[position];
  }

  function sprite(className = '', alt = 'Tante Chantal, jouw rekenbegeleider') {
    const classes = ['chantal-sprite', className].filter(Boolean).join(' ');
    return `<img class="${classes}" src="${ASSET_PATH}" alt="${alt}" draggable="false">`;
  }

  return { ASSET_PATH, LINES, ageBand, line, sprite };
});
