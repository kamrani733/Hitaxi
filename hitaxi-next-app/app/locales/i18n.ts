import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import EnProfile from './lang/en/profile.json';
import UkProfile from './lang/uk/profile.json';

const resources = {
  en: {
    profile: EnProfile,
  },
  uk: {
    profile: UkProfile,
  },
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
