import { useQuery } from '@tanstack/react-query';
import { GetPrivacies } from '../../api/profile/privacies';
import { useTranslation } from 'react-i18next';

export default function useGetPrivacy() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language; // Get current language code
  
  const {
    data: Privacies,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Privacies', currentLang], // Add language to query key for proper caching
    queryFn: () => GetPrivacies(currentLang),
    staleTime: Infinity,
  });

  return { Privacies, isLoading, isError, error };
}
