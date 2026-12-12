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
        'Klaar voor een avontuur? Jij rekent, ik help je met een slim plan.',
        'Een groot avontuur begint met een klein stapje. Zullen we?',
        'Mijn rekensleutel glimt al. Jij kiest de eerste stap!'
      ],
      middle: [
        'Hoi! Ik ben Tante Chantal. Van een grote droom maken we samen een slim stappenplan.',
        'Elke sterke oplossing begint met één goede stap. Welke stap kies jij?',
        'Een stevig antwoord bouw je net als een huis: rustig en met een goed plan.',
        'Ik heb de routekaart. Jij hebt de rekenkracht. Samen komen we er.'
      ],
      senior: [
        'Hoi! Ik ben Tante Chantal. Ik maak van lastige doelen een haalbaar plan — dat gaan wij met rekenen ook doen.',
        'Jij hoeft het niet meteen te weten. Een goede aanpak brengt je verder dan gokken.',
        'Een slim plan is geen omweg; het is de kortste route naar een sterk antwoord.',
        'Zelfs een groot woonplan begint met rekenen. Vandaag bouwen we aan jouw strategie.'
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
        'Knap gebouwd! Jouw plan bracht je bij het antwoord.',
        'Zo zo, rekenkanjer! Die deur springt meteen open.',
        'Kijk jou eens stralen. Dat antwoord zit stevig in elkaar!'
      ],
      middle: [
        'Sterk gerekend! Je koos een slimme stap en maakte hem af.',
        'Mooi werk! Jouw aanpak opent de volgende deur.',
        'Zo zo! Met deze strategie kun je een heel rekenhuis bouwen.',
        'Dat antwoord staat als een huis. Op naar de volgende missie!'
      ],
      senior: [
        'Sterk aangepakt. Je oplossing klopt en je strategie werkt.',
        'Goed onderbouwd! Met zo’n plan kun je ook een moeilijker probleem aan.',
        'Zo zo, scherp gezien. Je berekening en controle passen perfect bij elkaar.',
        'Een hypotheekplan vraagt overzicht; jouw rekenplan laat precies dat zien.'
      ]
    }
  };

  const SEASONAL_LINES = {
    young: [
      'De kerstlichtjes fonkelen, maar jij straalt nog harder met dit rekenplan!',
      'Ho ho ho, niet haasten: eerst tellen, dan schittert het antwoord vanzelf.'
    ],
    middle: [
      'Ieder goed antwoord is een lampje in onze rekenkerstboom.',
      'We pakken deze som in drie nette stappen in. Dat is pas een mooi kerstcadeau.'
    ],
    senior: [
      'Een sterk rekenplan geeft meer licht dan een hele rij kerstlampjes.',
      'Decembermissie: rustig analyseren, slim rekenen en je uitkomst controleren.'
    ]
  };

  const PLAN_LINES = {
    young: ['Steen voor steen, stap voor stap.', 'Eerst een tekening, dan gaan we bouwen.'],
    middle: ['Een antwoord dat staat als een huis begint met een goed rekenplan.', 'Een slimme keuze nu maakt de volgende stap makkelijker.'],
    senior: ['Een sterk financieel plan begint met betrouwbare berekeningen.', 'Overzicht, strategie en controle: zo wordt een groot plan haalbaar.']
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

  function planLine(group, index = 0) {
    const choices = PLAN_LINES[ageBand(group)];
    return choices[Math.abs(Number(index) || 0) % choices.length];
  }

  function seasonalLine(group, index = 0, date = new Date()) {
    const month = date.getMonth();
    const inHolidaySeason = month === 11 || (month === 0 && date.getDate() <= 6);
    if (!inHolidaySeason) return '';
    const choices = SEASONAL_LINES[ageBand(group)];
    return choices[Math.abs(Number(index) || 0) % choices.length];
  }

  function sprite(className = '', alt = 'Tante Chantal, jouw rekenbegeleider') {
    const classes = ['chantal-sprite', className].filter(Boolean).join(' ');
    return `<img class="${classes}" src="${ASSET_PATH}" alt="${alt}" draggable="false">`;
  }

  return { ASSET_PATH, LINES, PLAN_LINES, SEASONAL_LINES, ageBand, line, planLine, seasonalLine, sprite };
});
