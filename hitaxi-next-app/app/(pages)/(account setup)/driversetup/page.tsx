'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/driver-setup/container';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export default function DriverSetup(): JSX.Element {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <>
      <Navbar title={isClient ? t('driver.uploadDocuments') : 'Upload Documents'} hasChildNode={true} />
      <Container />
    </>
  );
}
