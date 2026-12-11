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
    rescue: { icon: '🏰', name: 'Red Lumi', action: 'Breek een slot van de toren' }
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

  function curriculumFor(group) {
    return CURRICULA[group] || CURRICULA[2];
  }

  return { MISSION_ORDER, MISSIONS, CURRICULA, curriculumFor };
});
