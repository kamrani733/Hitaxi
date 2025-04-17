'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import Container from '@/app/components/driver/quests/Container';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation('quest');

  return (
    <>
      <div className="pt-2 px-5 mb-20">
        <Navbar title={t('Available Quests')} hasChildNode={false} moreOptionEnable />
        <Container />
      </div>
      <SideNav />
    </>
  );
}
