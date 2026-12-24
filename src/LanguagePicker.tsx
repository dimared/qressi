import {Select} from '@gravity-ui/uikit';
import {setLanguagePreference, t, type LanguagePreference} from './i18n';
import type {Notify} from './types';
import {useLanguage} from './useLanguage';

export default function LanguagePicker({notify}: {notify: Notify}) {
  const {language, preference} = useLanguage();
  return (
    <Select
      className="language-picker"
      size="m"
      width={64}
      aria-label={t('Язык интерфейса')}
      value={[preference]}
      renderSelectedOptions={() => language.toUpperCase()}
      options={[
        {value: 'system', content: t('Язык устройства')},
        {value: 'ru', content: 'Русский'},
        {value: 'en', content: 'English'},
      ]}
      onUpdate={([next]) => {
        void setLanguagePreference(next as LanguagePreference).catch(() =>
          notify(t('Не удалось сохранить язык. Попробуйте ещё раз.')),
        );
      }}
    />
  );
}
