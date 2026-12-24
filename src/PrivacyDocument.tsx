import {useEffect, useState} from 'react';
import Dialog from './Dialog';
import {t} from './i18n';
import {useLanguage} from './useLanguage';

export default function PrivacyDocument({onClose}: {onClose: () => void}) {
  const {language} = useLanguage();
  const [text, setText] = useState(t('Загрузка…'));
  useEffect(() => {
    const controller = new AbortController();
    setText(t('Загрузка…'));
    fetch(`${import.meta.env.BASE_URL}${language === 'en' ? 'PRIVACY.en.md' : 'PRIVACY.md'}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(t('Документ недоступен.'));
        return response.text();
      })
      .then(setText)
      .catch((error) => {
        if (!controller.signal.aborted)
          setText(error instanceof Error ? t(error.message) : t('Документ недоступен.'));
      });
    return () => controller.abort();
  }, [language]);
  return (
    <Dialog title={t('Конфиденциальность')} onClose={onClose} wide>
      <pre className="privacy-text">{text}</pre>
    </Dialog>
  );
}
