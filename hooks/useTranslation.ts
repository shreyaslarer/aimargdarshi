import { useState, useEffect } from 'react';
import { i18n } from '../services/i18n';

export function useTranslation() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const unsubscribe = i18n.subscribe(() => {
      forceUpdate(prev => prev + 1);
    });
    return unsubscribe;
  }, []);

  return {
    t: (key: string) => i18n.t(key),
    language: i18n.getLanguage(),
    setLanguage: (lang: any) => i18n.setLanguage(lang),
  };
}
