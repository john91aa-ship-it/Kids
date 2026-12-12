(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenCampaign = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CHAPTERS = [
    { id: 'race3d', icon: '🏎️💎', title: 'Het gestolen licht', scene: '🦊🏎️ ✨ 🌑', goal: 'Achtervolg de schaduwkar en win Lumi’s lichtkristal terug.', action: 'Kies de juiste antwoordpoort om de kar in te halen.', reward: '💎 Lichtkristal' },
    { id: 'balloon', icon: '🎈🌩️', title: 'Storm boven het bos', scene: '🦊🎈 🌩️ 🐿️', goal: 'Red de bosdieren uit de schaduwstorm.', action: 'Bereken de windcode zodat de ballon naar het juiste dier vliegt.', reward: '🪶 Windveer' },
    { id: 'treasure', icon: '🗺️🔑', title: 'Sleutelbaai', scene: '🦊 🏝️ 🔑 🏰', goal: 'Vind de magische sleutel voor Lumi’s kasteel.', action: 'Los het runeteken op om het juiste zandvak te openen.', reward: '🔑 Kasteelsleutel' },
    { id: 'rocket', icon: '🚀🌟', title: 'De sterrenvlucht', scene: '🦊🚀 ⭐ 🗼', goal: 'Breng het licht naar de donkere uitkijktoren.', action: 'Bereken de brandstofcode en houd de raket op koers.', reward: '🌟 Sterrenkern' },
    { id: 'duel', icon: '🛡️🏰', title: 'De laatste schaduwpoort', scene: '🦊🛡️ 🏰 🦉', goal: 'Breek de schaduwstenen en bevrijd Lumi.', action: 'Kies de steen met de juiste uitkomst.', reward: '🦉 Lumi gered' }
  ];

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

  function canStart(player, id) {
    const index = CHAPTERS.findIndex(item => item.id === id);
    return index >= 0 && (index <= step(player) || step(player) === CHAPTERS.length);
  }

  function advance(player, id, ratio) {
    const index = CHAPTERS.findIndex(item => item.id === id);
    const won = index >= 0 && ratio >= 0.65;
    if (!won || index !== step(player)) return { won, advanced: false, complete: step(player) === CHAPTERS.length };
    player.campaignStep = Math.min(CHAPTERS.length, index + 1);
    player.campaignRewards = Array.isArray(player.campaignRewards) ? player.campaignRewards : [];
    if (!player.campaignRewards.includes(CHAPTERS[index].reward)) player.campaignRewards.push(CHAPTERS[index].reward);
    return { won: true, advanced: true, complete: player.campaignStep === CHAPTERS.length };
  }

  function learningGoal(type, group) {
    const [domain, core] = DOMAINS[type] || ['Probleemoplossen', 15];
    const level = group <= 3 ? 'concreet en herkenbaar' : group <= 5 ? 'met modellen en een eigen strategie' : 'toegepast in nieuwe situaties';
    return { domain, core, label: `${domain}: ${level}` };
  }

  return { CHAPTERS, DOMAINS, step, chapter, canStart, advance, learningGoal };
});
