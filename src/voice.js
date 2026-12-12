/* © 2026 Jan Brink. Alle rechten voorbehouden. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TanteChantalVoice = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PROFILE = { lang: 'nl-NL', rate: 0.94, pitch: 1.02, volume: 1, pause: 90 };
  const VOICE_NAME = 'Tante Chantal · vaste appstem';
  const NATURAL_NAME = /google|microsoft|siri|samsung|android|acapela|vocalizer|enhanced|premium|natural|fenna|colette|lotte|claire|ellen|femke|female|nl-nl/i;
  const ROBOT_NAME = /espeak|compact|robot|pico/i;

  function isDutch(voice) {
    return /^nl(?:-|_)/i.test(voice?.lang || '') || /dutch|nederlands/i.test(voice?.name || '');
  }

  function scoreVoice(voice) {
    if (!voice) return -Infinity;
    let score = 0;
    if (/^nl-NL$/i.test(voice.lang || '')) score += 140;
    else if (isDutch(voice)) score += 110;
    if (voice.localService) score += 8;
    if (voice.default) score += 4;
    if (NATURAL_NAME.test(voice.name || '')) score += 45;
    if (ROBOT_NAME.test(voice.name || '')) score -= 80;
    return score;
  }

  function chooseVoice(voices) {
    const list = Array.isArray(voices) ? voices.filter(Boolean) : [];
    return [...list].sort((left, right) => scoreVoice(right) - scoreVoice(left))[0] || null;
  }

  function prepareText(value) {
    return String(value || '')
      .replace(/(\d+)\s*×\s*(\d+)/g, '$1 keer $2')
      .replace(/(\d+)\s*[:÷]\s*(\d+)/g, '$1 gedeeld door $2')
      .replace(/−/g, ' min ')
      .replace(/=/g, ' is ')
      .replace(/%/g, ' procent')
      .replace(/€\s*/g, 'euro ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function chunks(value, limit = 150) {
    const text = prepareText(value);
    if (!text) return [];
    const sentences = text.match(/[^.!?]+[.!?]?/g) || [text];
    const result = [];
    sentences.forEach(sentence => {
      const clean = sentence.trim();
      if (clean.length <= limit) {
        result.push(clean);
        return;
      }
      const words = clean.split(' ');
      let part = '';
      words.forEach(word => {
        if (part && `${part} ${word}`.length > limit) {
          result.push(part);
          part = word;
        } else {
          part = part ? `${part} ${word}` : word;
        }
      });
      if (part) result.push(part);
    });
    return result;
  }

  return { PROFILE, VOICE_NAME, chooseVoice, chunks, isDutch, prepareText, scoreVoice };
});
