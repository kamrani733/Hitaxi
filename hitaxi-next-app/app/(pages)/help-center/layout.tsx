'use client';

import { useTranslation } from 'react-i18next';
import Navbar from '@/app/components/layout/navbar';

export default function HelpCenterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  const { t } = useTranslation('profile');
  
  return (
    <div className="px-5">
      <Navbar title={t('Help Center')} titleClassName="mt-1" hasChildNode moreOptionEnable rootRouter="/profile" />

      {children}
    </div>
  );
}
