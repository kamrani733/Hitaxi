'use client';

import { useTranslation } from 'react-i18next';
import Container from '@/app/components/profile/customer-service/container';

export default function Page(): JSX.Element {
  const { t } = useTranslation('profile');
  
  return (
    <Container />
  );
}
 

