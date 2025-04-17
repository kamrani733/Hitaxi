import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

// all profile sections :
import EnProfile from './lang/en/profile.json';
import UkProfile from './lang/uk/profile.json';

// nav bar section :
import EnNavBar from './lang/en/navBar.json';
import UkNavBar from './lang/uk/navBar.json';

// wallet section :
import EnWallet from './lang/en/wallet.json';
import UkWallet from './lang/uk/wallet.json';

// inbox section :
import EnInbox from './lang/en/inbox.json';
import UkInbox from './lang/uk/inbox.json';

// quest section :
import EnQuest from './lang/en/quest.json';
import UkQuest from './lang/uk/quest.json';

// home section :
import EnHome from './lang/en/home.json';
import UkHome from './lang/uk/home.json';

// onboarding section :
import EnOnboarding from './lang/en/onboarding.json';
import UkOnboarding from './lang/uk/onboarding.json';

// auth section :
import EnAuth from './lang/en/auth.json';
import UkAuth from './lang/uk/auth.json';

// others :
import EnOthers from './lang/en/others.json';
import UkOthers from './lang/uk/others.json';

const resources = {
  en: {
    profile: EnProfile,
    navBar: EnNavBar,
    wallet: EnWallet,
    inbox: EnInbox,
    quest: EnQuest,
    home: EnHome,
    onboarding: EnOnboarding,
    auth: EnAuth,
    others: EnOthers,
  },
  uk: {
    profile: UkProfile,
    navBar: UkNavBar,
    wallet: UkWallet,
    inbox: UkInbox,
    quest: UkQuest,
    home: UkHome,
    onboarding: UkOnboarding,
    auth: UkAuth,
    others: UkOthers,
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
