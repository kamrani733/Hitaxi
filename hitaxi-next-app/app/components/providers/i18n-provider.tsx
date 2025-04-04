'use client';

import { ReactNode, useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/app/locales/i18n';
import LoadingPage from '../common/loading/loading-page';

export default function I18nProvider({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('i18nextLng');
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang);
    }
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <LoadingPage />;
  }
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
