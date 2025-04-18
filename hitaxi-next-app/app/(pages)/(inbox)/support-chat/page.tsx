'use client';

import Container from '@/app/components/inbox/chat/container';
import Navbar from '@/app/components/layout/navbar';
import { useTranslation } from 'react-i18next';

export default function Chat(): JSX.Element {
  const { t } = useTranslation('inbox');

  return (
    <>
      <div className="p-3">
        <Navbar title={t('Inbox')} hasChildNode={false} searchEnable={true} moreOptionEnable={true} />
      </div>
      <Container type="support" />
    </>
  );
}
