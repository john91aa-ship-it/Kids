(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RekenGameUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MODES = {
    race3d: { icon: '🏎️', answerIcon: '🚧', prompt: 'Kies de juiste poort', scene: 'Racebaan' },
    balloon: { icon: '🎈', answerIcon: '💨', prompt: 'Kies de juiste windroute', scene: 'Luchtmissie' },
    treasure: { icon: '🔑', answerIcon: '🏝️', prompt: 'Open het juiste zandvak', scene: 'Sleutelbaai' },
    rocket: { icon: '🚀', answerIcon: '⛽', prompt: 'Kies de juiste brandstofcel', scene: 'Ruimtemissie' },
    duel: { icon: '🛡️', answerIcon: '💥', prompt: 'Breek de juiste schaduwsteen', scene: 'Kasteelpoort' }
  };

  function mode(id) {
    return MODES[id] || { icon: '🔑', answerIcon: '✨', prompt: 'Kies het juiste antwoord', scene: 'Rekenmissie' };
  }

  function answerLabel(id, value) {
    const item = mode(id);
    return `${item.answerIcon} ${value}`;
  }

  return { MODES, mode, answerLabel };
});
