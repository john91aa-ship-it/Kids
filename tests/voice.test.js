'use strict';

const assert = require('node:assert/strict');
const voice = require('../src/voice.js');

const voices = [
  { name: 'eSpeak Dutch', lang: 'nl-NL', voiceURI: 'robot', localService: true, default: true },
  { name: 'Google Nederlands', lang: 'nl-NL', voiceURI: 'natural', localService: true, default: false },
  { name: 'English Voice', lang: 'en-US', voiceURI: 'english', localService: true, default: false }
];

assert.equal(voice.chooseVoice(voices).voiceURI, 'natural');
assert.equal(voice.isDutch(voices[0]), true);
assert.equal(voice.PROFILE.lang, 'nl-NL');
assert.ok(voice.PROFILE.rate > 0.85 && voice.PROFILE.rate < 1);
assert.ok(voice.PROFILE.pitch >= 1 && voice.PROFILE.pitch < 1.05);
assert.equal(voice.VOICE_NAME, 'Tante Chantal · vaste appstem');
assert.ok(voice.scoreVoice(voices[1]) > voice.scoreVoice(voices[0]));
assert.equal(voice.prepareText('9 × 1 = ?'), '9 keer 1 is ?');
assert.equal(voice.prepareText('12 : 3 = 4'), '12 gedeeld door 3 is 4');
assert.match(voice.prepareText('25% van €20'), /25 procent van euro 20/);
assert.ok(voice.chunks('Een korte zin. Nog een korte zin.').length >= 2);
assert.ok(voice.chunks('woord '.repeat(100), 80).every(part => part.length <= 80));

console.log('Alle stemtests zijn geslaagd.');
