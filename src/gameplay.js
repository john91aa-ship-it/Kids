(function (root, factory) {
  const api = factory(root.RekenConfig);
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./config.js'));
  root.RekenGameplay = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (config) {
  'use strict';

  function missionProgress(mode, index, total) {
    const mission = config.MISSIONS[mode] || { icon: '🔑', action: 'Ga verder' };
    const completed = Math.min(index, total);
    return {
      label: mission.action,
      visual: `${mission.icon} ${'◆'.repeat(completed)}${'◇'.repeat(Math.max(0, total - completed))}`
    };
  }

  function successMessage(mode) {
    const messages = {
      race: 'De wagen schiet door de volgende poort!',
      forest: 'Tante Chantal legt een lichtgevend spoor neer!',
      shop: 'Het juiste voorwerp gaat in de winkelmand!',
      river: 'Er verschijnt een stevige plank in de brug!',
      clock: 'Een klokdeur springt open!',
      rescue: 'Een slot van Lumi’s toren breekt!',
      race3d: 'Tante Chantal rijdt door de juiste poort en haalt de schaduwkar in!',
      balloon: 'De wind draait goed en Tante Chantal vliegt naar het volgende dier!',
      treasure: 'Het juiste zandvak opent en de sleutel komt dichterbij!',
      rocket: 'De brandstofcel licht op en de raket blijft op koers!',
      duel: 'De gekozen schaduwsteen breekt en de poort wordt zwakker!'
    };
    return messages[mode] || 'De missie gaat verder!';
  }

  return { missionProgress, successMessage };
});
