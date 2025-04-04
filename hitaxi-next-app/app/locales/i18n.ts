import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import EnTranslations from './lang/en.json';
import UkTranslations from './lang/uk.json';

const resources = {
  en: { translation: EnTranslations },
  uk: { translation: UkTranslations },
};

i18next.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources,
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
