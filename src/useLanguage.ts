import {useSyncExternalStore} from 'react';
import {getLanguage, getLanguagePreference, subscribeLanguage} from './i18n';

export function useLanguage() {
  const language = useSyncExternalStore(subscribeLanguage, getLanguage, getLanguage);
  const preference = useSyncExternalStore(subscribeLanguage, getLanguagePreference, getLanguagePreference);
  return {language, preference};
}
