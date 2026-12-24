import {Capacitor} from '@capacitor/core';
import english from './messages.en.json';

export type Language = 'en' | 'ru';
export type LanguagePreference = Language | 'system';
const STORAGE_KEY = 'qressi-language-v1';
const listeners = new Set<() => void>();
let preference: LanguagePreference = 'system';
let language = systemLanguage();
let watching = false;

function systemLanguage(): Language {
  const languages = typeof navigator === 'undefined' ? [] : navigator.languages || [navigator.language];
  for (const candidate of languages) {
    const code = candidate.split('-')[0].toLowerCase();
    if (code === 'ru' || code === 'en') return code;
  }
  return 'en';
}

export function getLanguage(): Language {
  return language;
}

export function getLocale(): string {
  return language === 'ru' ? 'ru-RU' : 'en-US';
}

export function getLanguagePreference(): LanguagePreference {
  return preference;
}

export function subscribeLanguage(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyPreference(next: LanguagePreference) {
  const resolved = next === 'system' ? systemLanguage() : next;
  const changed = next !== preference || resolved !== language;
  preference = next;
  language = resolved;
  if (typeof document !== 'undefined') document.documentElement.lang = language;
  if (changed) listeners.forEach((listener) => listener());
}

async function readPreference(): Promise<LanguagePreference> {
  const saved = Capacitor.isNativePlatform()
    ? (await (await import('@capacitor/preferences')).Preferences.get({key: STORAGE_KEY})).value
    : localStorage.getItem(STORAGE_KEY);
  return saved === 'ru' || saved === 'en' ? saved : 'system';
}

export async function setLanguagePreference(next: LanguagePreference): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    await (await import('@capacitor/preferences')).Preferences.set({key: STORAGE_KEY, value: next});
  } else localStorage.setItem(STORAGE_KEY, next);
  applyPreference(next);
}

export async function initializeLanguage(): Promise<void> {
  try {
    applyPreference(await readPreference());
  } catch {
    applyPreference('system');
  }
  if (watching) return;
  watching = true;
  const refresh = () => {
    if (document.hidden) return;
    void readPreference()
      .then(applyPreference)
      .catch(() => {});
  };
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) refresh();
  });
  window.addEventListener('focus', refresh);
  window.addEventListener('languagechange', () => applyPreference(preference));
  document.addEventListener('visibilitychange', refresh);
  if (Capacitor.getPlatform() === 'android') {
    void import('@capacitor/app')
      .then(({App}) =>
        App.addListener('appStateChange', ({isActive}) => {
          if (isActive) refresh();
        }),
      )
      .catch(() => {});
  }
}

const translations: Record<string, string> = english;
const russian = new Map(Object.entries(english).map(([ru, en]) => [en, ru]));

export function t(message: string, ...values: Array<string | number>): string {
  const translated = language === 'en' ? translations[message] || message : russian.get(message) || message;
  return translated.replace(/\{(\d+)\}/g, (placeholder, index: string) =>
    values[Number(index)] === undefined ? placeholder : String(values[Number(index)]),
  );
}
