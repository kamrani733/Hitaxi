import { useTranslation } from 'react-i18next';

export function useChangeLanguage() {
  const { i18n } = useTranslation('translation');

  function change(lng: 'uk' | 'en' | string) {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
  }

  return { change };
}
