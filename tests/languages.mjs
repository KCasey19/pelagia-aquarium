import { strict as assert } from 'node:assert';
import { languages, matchLanguage, scientificNames } from '../src/languages.js';

assert.deepEqual([...languages.keys()], ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko', 'es', 'fr']);
for (const [preferences, expected] of [
  [['zh-Hant-CN'], 'zh-Hant'],
  [['zh-Hans-HK'], 'zh-Hans'],
  [['zh-TW'], 'zh-Hant'],
  [['zh-HK'], 'zh-Hant'],
  [['zh-MO'], 'zh-Hant'],
  [['zh-CN'], 'zh-Hans'],
  [['zh-SG'], 'zh-Hans'],
  [['ja-JP'], 'ja'],
  [['ko-KR'], 'ko'],
  [['it-IT', 'fr-CA', 'en'], 'fr'],
  [['es-MX'], 'es'],
  [['en-GB', 'es'], 'en'],
  [['de'], 'en'],
  [[], 'en'],
])
  assert.equal(matchLanguage(preferences), expected);

function compareKeys(reference, value, path) {
  if (typeof reference === 'string') {
    assert.equal(typeof value, 'string', path);
    assert(value.trim().length, path);
    return;
  }
  assert.deepEqual(Object.keys(value).sort(), Object.keys(reference).sort(), path);
  for (const key of Object.keys(reference)) compareKeys(reference[key], value[key], path + '.' + key);
}
const english = languages.get('en');
for (const [code, messages] of languages) {
  compareKeys(english, messages, code);
  assert.equal(messages.zones.length, 4);
  assert.equal(messages.fish.length, scientificNames.length);
  assert.equal(new Set(messages.fish.map((f) => f.name)).size, 7);
  assert.equal(messages.instructions.hold.split('{key}').length, 2);
  for (const [i, fish] of messages.fish.entries()) {
    if (code !== 'en') assert.notEqual(fish.fact, english.fish[i].fact);
  }
}
console.log(
  'Language matching, translated controls, four zones and all seven profiles passed in',
  languages.size,
  'languages',
);
