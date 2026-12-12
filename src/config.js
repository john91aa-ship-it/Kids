(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenConfig = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MISSION_ORDER = ['race', 'forest', 'shop', 'river', 'clock', 'rescue'];

  const MISSIONS = {
    race: { icon: '🏎️', name: 'De Rekenrace', action: 'Rijd naar de volgende poort' },
    forest: { icon: '🌳', name: 'Het Fluisterbos', action: 'Leg een nieuw spoor' },
    shop: { icon: '🛒', name: 'De Dierenwinkel', action: 'Stop iets in de mand' },
    river: { icon: '🌊', name: 'De Getallenrivier', action: 'Plaats een brugplank' },
    clock: { icon: '🕰️', name: 'Het Klokkasteel', action: 'Open een klokdeur' },
    rescue: { icon: '🏰', name: 'Red Lumi', action: 'Breek een slot van de toren' },
    race3d: { icon: '🏎️', name: 'Het gestolen licht', action: 'Haal de schaduwkar in' },
    balloon: { icon: '🎈', name: 'Storm boven het bos', action: 'Vlieg naar het volgende dier' },
    treasure: { icon: '🔑', name: 'Sleutelbaai', action: 'Open het volgende zandvak' },
    rocket: { icon: '🚀', name: 'De sterrenvlucht', action: 'Vul de volgende brandstofcel' },
    duel: { icon: '🛡️', name: 'De schaduwpoort', action: 'Breek de volgende schaduwsteen' }
  };

  const CURRICULA = {
    2: { race: ['count', 'next'], forest: ['compare', 'plus'], shop: ['count', 'story'], river: ['minus', 'split'], clock: ['clock', 'next'], rescue: ['count', 'plus', 'minus', 'story'] },
    3: { race: ['plus', 'minus'], forest: ['next', 'compare', 'place'], shop: ['money', 'story'], river: ['plus', 'minus', 'split'], clock: ['clock', 'place'], rescue: ['plus', 'minus', 'money', 'clock'] },
    4: { race: ['plus', 'minus'], forest: ['tables', 'place'], shop: ['money', 'story'], river: ['divide', 'measure'], clock: ['clock', 'fraction'], rescue: ['tables', 'divide', 'money', 'clock'] },
    5: { race: ['plus', 'minus'], forest: ['tables', 'place'], shop: ['money', 'story'], river: ['divide', 'measure'], clock: ['clock', 'fraction'], rescue: ['plus', 'minus', 'tables', 'divide', 'fraction', 'money'] },
    6: { race: ['plus', 'minus', 'decimal'], forest: ['tables', 'divide', 'place'], shop: ['money', 'percent'], river: ['fraction', 'measure', 'area'], clock: ['clock', 'ratio'], rescue: ['decimal', 'fraction', 'percent', 'ratio', 'area'] },
    7: { race: ['decimal', 'percent'], forest: ['fraction', 'ratio'], shop: ['money', 'percent'], river: ['area', 'scale'], clock: ['clock', 'average'], rescue: ['decimal', 'fraction', 'percent', 'ratio', 'scale', 'average'] },
    8: { race: ['decimal', 'percent'], forest: ['fraction', 'ratio'], shop: ['money', 'percent'], river: ['area', 'scale'], clock: ['average', 'clock'], rescue: ['decimal', 'fraction', 'percent', 'ratio', 'area', 'scale', 'average'] }
  };

  // Dit is het normale aanbod per jaargroep. Het Oefenplein gebruikt dezelfde
  // bron als de avonturen, zodat een wijziging nooit maar op één plek belandt.
  const GROUP_TYPES = {
    2: ['count', 'next', 'compare', 'plus', 'minus', 'split', 'clock', 'story'],
    3: ['next', 'compare', 'plus', 'minus', 'split', 'place', 'clock', 'money', 'story'],
    4: ['plus', 'minus', 'split', 'tables', 'divide', 'place', 'clock', 'money', 'story', 'fraction', 'measure'],
    5: ['plus', 'minus', 'tables', 'divide', 'place', 'clock', 'money', 'story', 'fraction', 'measure'],
    6: ['plus', 'minus', 'tables', 'divide', 'place', 'decimal', 'clock', 'money', 'story', 'fraction', 'percent', 'ratio', 'measure', 'area'],
    7: ['plus', 'minus', 'tables', 'divide', 'place', 'decimal', 'clock', 'money', 'story', 'fraction', 'percent', 'ratio', 'measure', 'area', 'scale', 'average'],
    8: ['plus', 'minus', 'tables', 'divide', 'place', 'decimal', 'clock', 'money', 'story', 'fraction', 'percent', 'ratio', 'measure', 'area', 'scale', 'average']
  };

  const LEARNING_DOMAINS = {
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

  function curriculumFor(group) {
    return CURRICULA[group] || CURRICULA[2];
  }

  function typesForGroup(group) {
    return [...(GROUP_TYPES[group] || GROUP_TYPES[2])];
  }

  function groupsForType(type) {
    return Object.keys(GROUP_TYPES)
      .map(Number)
      .filter(group => GROUP_TYPES[group].includes(type));
  }

  function isTypeForGroup(type, group) {
    return typesForGroup(group).includes(type);
  }

  function questionGroup(selectedGroup, adaptiveLevel, curve = 0) {
    const selected = Math.max(2, Math.min(8, Number(selectedGroup) || 2));
    const lower = Math.max(2, selected - 1);
    return Math.max(lower, Math.min(selected, (Number(adaptiveLevel) || selected) + Number(curve || 0)));
  }

  function learningGoalFor(type, group) {
    const [domain, coreGoal] = LEARNING_DOMAINS[type] || ['Wiskundig probleemoplossen', 15];
    const level = group <= 3 ? 'met concreet materiaal en herkenbare situaties' : group <= 5 ? 'met modellen en een eigen rekenstrategie' : 'toegepast in nieuwe en praktische situaties';
    return { domain, coreGoal, level, label: `${domain}: ${level}` };
  }

  return {
    MISSION_ORDER,
    MISSIONS,
    CURRICULA,
    GROUP_TYPES,
    LEARNING_DOMAINS,
    curriculumFor,
    groupsForType,
    isTypeForGroup,
    learningGoalFor,
    questionGroup,
    typesForGroup
  };
});
