import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

// Define the shape of your translation resources
interface Resources {
  [language: string]: {
    translation: {
      welcome: string;
      // Add more keys as needed
    };
  };
}

const resources: Resources = {
  en: {
    translation: {
      welcome: 'Welcome to my app',
    },
  },
  es: {
    translation: {
      welcome: 'Bienvenido a mi aplicación',
    },
  },
};

i18next.use(initReactI18next).init({
  lng: 'en', // Default language
  fallbackLng: 'en',
  resources,
  interpolation: {
    escapeValue: false, // React escapes values by default
  },
});

export default i18next;
