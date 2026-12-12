(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenCampaign = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CHAPTERS = [
    { id: 'race3d', icon: '🏎️💎', title: 'Het gestolen licht', scene: '🏎️ ✨ 🌑', goal: 'Achtervolg de schaduwkar en win Lumi’s lichtkristal terug.', action: 'Kies de juiste antwoordpoort om de kar in te halen.', reward: '💎 Lichtkristal' },
    { id: 'balloon', icon: '🎈🌩️', title: 'Storm boven het bos', scene: '🎈 🌩️ 🐿️', goal: 'Red de bosdieren uit de schaduwstorm.', action: 'Bereken de windcode zodat de ballon naar het juiste dier vliegt.', reward: '🪶 Windveer' },
    { id: 'treasure', icon: '🗺️🔑', title: 'Sleutelbaai', scene: '🏝️ 🔑 🏰', goal: 'Vind de magische sleutel voor Lumi’s kasteel.', action: 'Los het runeteken op om het juiste zandvak te openen.', reward: '🔑 Kasteelsleutel' },
    { id: 'rocket', icon: '🚀🌟', title: 'De sterrenvlucht', scene: '🚀 ⭐ 🗼', goal: 'Breng het licht naar de donkere uitkijktoren.', action: 'Bereken de brandstofcode en houd de raket op koers.', reward: '🌟 Sterrenkern' },
    { id: 'duel', icon: '🛡️🏰', title: 'De laatste schaduwpoort', scene: '🛡️ 🏰 🦉', goal: 'Breek de schaduwstenen en bevrijd Lumi.', action: 'Kies de steen met de juiste uitkomst.', reward: '🦉 Lumi gered' }
  ];

  const GROUP_ADVENTURES = {
    young: {
      race3d: { goal: 'Haal het lichtje terug voor Lumi.', action: 'Tel of reken en kies de goede poort.' },
      balloon: { goal: 'Help de bosdieren veilig uit de wolken.', action: 'Kies met jouw antwoord naar welk dier de ballon vliegt.' },
      treasure: { goal: 'Zoek de sleutel die in het zand verstopt ligt.', action: 'Los de kleine rekensom op en open één zandvak.' },
      rocket: { goal: 'Breng een fonkelende ster naar Lumi.', action: 'Geef de raket met jouw antwoord precies genoeg brandstof.' },
      duel: { goal: 'Open samen de poort en bevrijd Lumi.', action: 'Kies de goede steen. Iedere som maakt de poort zachter.' }
    },
    middle: {
      race3d: { goal: 'Achtervolg de schaduwkar en win Lumi’s lichtkristal terug.', action: 'Bereken de routecode en kies de juiste poort.' },
      balloon: { goal: 'Red de bosdieren voordat de schaduwstorm terugkomt.', action: 'Bereken de windcode en stuur de ballon naar het goede dier.' },
      treasure: { goal: 'Vind de kasteelsleutel op Sleutelbaai.', action: 'Los het raadsel op en open het juiste zandvak.' },
      rocket: { goal: 'Breng het sterrenlicht naar de donkere uitkijktoren.', action: 'Bereken de brandstofcode en houd de raket op koers.' },
      duel: { goal: 'Breek de laatste schaduwstenen en bevrijd Lumi.', action: 'Kies de steen met de juiste uitkomst en controleer je plan.' }
    },
    senior: {
      race3d: { goal: 'Onderschep de schaduwkar voordat het lichtkristal verdwijnt.', action: 'Analyseer de berekening en neem de snelste juiste route.' },
      balloon: { goal: 'Coördineer de redding van de bosdieren in de schaduwstorm.', action: 'Bereken de windroute en controleer of je uitkomst logisch is.' },
      treasure: { goal: 'Ontcijfer de kaart en lokaliseer de sleutel van het kasteel.', action: 'Los de code op en kies het vak dat bij je berekening past.' },
      rocket: { goal: 'Herstel de lichtverbinding met de uitkijktoren.', action: 'Bereken de brandstofcode en controleer koers en uitkomst.' },
      duel: { goal: 'Combineer alles wat je leerde en bevrijd Lumi.', action: 'Kies een strategie, controleer je antwoord en breek de juiste steen.' }
    }
  };

  const DOMAINS = {
    count: ['Getallen', 10], next: ['Getallen', 10], compare: ['Getallen', 10],
    plus: ['Getallen en bewerkingen', 10], minus: ['Getallen en bewerkingen', 10],
    split: ['Getallen en bewerkingen', 10], tables: ['Getallen en bewerkingen', 10],
    divide: ['Getallen en bewerkingen', 10], place: ['Getallen', 10],
    fraction: ['Breuken', 10], decimal: ['Decimale getallen', 10],
    percent: ['Verhoudingen', 10], ratio: ['Verhoudingen', 10],
    clock: ['Grootheden en eenheden', 11], money: ['Grootheden en eenheden', 11],
    measure: ['Grootheden en eenheden', 11], area: ['Meetkunde', 14],
    scale: ['Meetkunde', 14], average: ['Data', 12], story: ['Probleemoplossen', 15]
  };

  function step(player) {
    const value = Number(player && player.campaignStep) || 0;
    return Math.max(0, Math.min(CHAPTERS.length, value));
  }

  function chapter(id) {
    return CHAPTERS.find(item => item.id === id) || CHAPTERS[0];
  }

  function ageBand(group) {
    const level = Number(group) || 2;
    if (level <= 3) return 'young';
    if (level <= 5) return 'middle';
    return 'senior';
  }

  function chapterForGroup(id, group) {
    const base = chapter(id);
    return { ...base, ...(GROUP_ADVENTURES[ageBand(group)][base.id] || {}) };
  }

  function canStart(player, id) {
    const index = CHAPTERS.findIndex(item => item.id === id);
    return index >= 0 && (index <= step(player) || step(player) === CHAPTERS.length);
  }

  function advance(player, id, ratio) {
    const index = CHAPTERS.findIndex(item => item.id === id);
    const won = index >= 0 && ratio >= 0.65;
    if (!won || index !== step(player)) return { won, advanced: false, complete: step(player) === CHAPTERS.length };
    const completedBefore = Math.max(0, Math.floor(Number(player.journeysCompleted) || 0));
    player.campaignStep = Math.min(CHAPTERS.length, index + 1);
    player.campaignRewards = Array.isArray(player.campaignRewards) ? player.campaignRewards : [];
    if (!player.campaignRewards.includes(CHAPTERS[index].reward)) player.campaignRewards.push(CHAPTERS[index].reward);
    if (player.campaignStep === CHAPTERS.length) {
      player.journeysCompleted = completedBefore + 1;
    }
    return { won: true, advanced: true, complete: player.campaignStep === CHAPTERS.length };
  }

  function journeysCompleted(player) {
    const saved = Math.max(0, Math.floor(Number(player && player.journeysCompleted) || 0));
    const legacyCompletion = step(player) === CHAPTERS.length ? 1 : 0;
    return Math.max(saved, legacyCompletion);
  }

  function restart(player) {
    if (!player || step(player) !== CHAPTERS.length) return false;
    player.journeysCompleted = journeysCompleted(player);
    player.campaignStep = 0;
    return true;
  }

  function learningGoal(type, group) {
    const [domain, core] = DOMAINS[type] || ['Probleemoplossen', 15];
    const level = group <= 3 ? 'concreet en herkenbaar' : group <= 5 ? 'met modellen en een eigen strategie' : 'toegepast in nieuwe situaties';
    return { domain, core, label: `${domain}: ${level}` };
  }

  return { CHAPTERS, DOMAINS, GROUP_ADVENTURES, step, chapter, chapterForGroup, canStart, advance, journeysCompleted, restart, learningGoal };
});
