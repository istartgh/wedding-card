import { createI18n } from 'vue-i18n';
import ko from './locales/ko.json';
import en from './locales/en.json';
import zh from './locales/zh.json';

const STORAGE_KEY = 'wedding-locale';

export const messages = { ko, en, zh };
export type Locale = keyof typeof messages;

export function detectLocale(): Locale {
  const saved = readStoredLocale();
  if (saved && saved in messages) return saved as Locale;
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith('zh')) return 'zh';
  if (lang.startsWith('en')) return 'en';
  if (lang.startsWith('ko')) return 'ko';
  return 'zh';
}

// `window.localStorage` rather than the bare global: some runtimes (and
// browsers with storage blocked) expose an unusable `localStorage`.
function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'zh',
  messages,
});

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage unavailable — the switch still works for this page load.
  }
  document.documentElement.lang = locale;
}

document.documentElement.lang = i18n.global.locale.value;
