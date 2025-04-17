'use client';

import { Tabs, Tab } from "@heroui/react";
import FAQSection from './FAQ-section';
import ContactUsSection from './contact-us-section';
import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';

export default function TabSelector() {
  const { t } = useTranslation('profile');
  
  return (
    <div className="flex w-full flex-col">
      <Tabs
        aria-label="Options"
        color="primary"
        variant="underlined"
        className="mt-[20px]"
        classNames={{
          tabList:
            'gap-6 w-full relative rounded-none p-0 border-b border-divider',
          cursor: 'w-full bg-primary',
          tab: 'w-[50%] px-0 h-12',
          tabContent: 'group-data-[selected=true]:text-primary text-[18px]',
        }}
      >
        <Tab
          key="faq"
          title={
            <div className="flex items-center space-x-2">
              <span>{t('FAQ')}</span>
            </div>
          }
        >
          <Suspense>
            <FAQSection />
          </Suspense>
        </Tab>
        <Tab
          key="contact-us"
          title={
            <div className="flex items-center space-x-2">
              <span>{t('Contact us')}</span>
            </div>
          }
        >
          <ContactUsSection />
        </Tab>
      </Tabs>
    </div>
  );
}
