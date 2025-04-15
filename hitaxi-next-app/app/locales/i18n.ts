import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

// all profile sections :
import EnProfile from './lang/en/profile.json';
import UkProfile from './lang/uk/profile.json';

// nav bar section :
import EnNavBar from './lang/en/navBar.json';
import UkNavBar from './lang/uk/navBar.json';

const resources = {
  en: {
    profile: EnProfile,
    navBar: EnNavBar,
  },
  uk: {
    profile: UkProfile,
    navBar: UkNavBar,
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
