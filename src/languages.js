// The same dictionaries ship with the website and the single-file offline edition.
import en from './locales/en.json' with { type: 'json' };
import traditional from './locales/zh-Hant.json' with { type: 'json' };
import simplified from './locales/zh-Hans.json' with { type: 'json' };
import ja from './locales/ja.json' with { type: 'json' };
import ko from './locales/ko.json' with { type: 'json' };
import es from './locales/es.json' with { type: 'json' };
import fr from './locales/fr.json' with { type: 'json' };

export const languages = new Map([
  ['en', en],
  ['zh-Hant', traditional],
  ['zh-Hans', simplified],
  ['ja', ja],
  ['ko', ko],
  ['es', es],
  ['fr', fr],
]);

export const scientificNames = [
  'Rhincodon typus',
  'Carcharhinus melanopterus',
  'Mobula alfredi',
  'Zebrasoma flavescens',
  'Zanclus cornutus',
  'Pseudanthias squamipinnis',
  'Paracanthurus hepatus',
];
const key = 'pelagia.language';
export function matchLanguage(preferences) {
  for (const tag of preferences) {
    const parts = tag.toLowerCase().split('-');
    if (parts[0] === 'zh') {
      // An explicit script takes priority over a region, e.g. zh-Hans-HK.
      const useTraditional =
        parts.includes('hant') ||
        (!parts.includes('hans') && parts.some((p) => ['tw', 'hk', 'mo'].includes(p)));
      return useTraditional ? 'zh-Hant' : 'zh-Hans';
    }
    if (languages.has(parts[0])) return parts[0];
  }
  return 'en';
}

function initialLanguage() {
  try {
    const saved = localStorage.getItem(key);
    if (languages.has(saved)) return saved;
  } catch {
    // A file:// page or a private browsing session may disallow storage.
  }
  return matchLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || 'en']);
}

export let t = en;
export function setLanguage(code) {
  const lang = code ?? initialLanguage();
  if (!languages.has(lang)) return;
  t = languages.get(lang);
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelector('#loading small').textContent = t.loading;
  if (code) {
    try {
      localStorage.setItem(key, lang);
    } catch {
      // The selection still works for the current visit.
    }
  }
}
