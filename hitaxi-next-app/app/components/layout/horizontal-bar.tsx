'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  initialRoute: string;
};

export default function HorizontalBar({ initialRoute }: Props): JSX.Element {
  const { t } = useTranslation('inbox');
  const [activeTab, setActiveTab] = useState(initialRoute);
  const router = useRouter();
  return (
    <nav className="flex items-center my-2">
      <div
        className={`flex items-center xl:text-[18px] font-semibold justify-center basis-1/2 rounded ${activeTab === 'general' ? 'border-yellow-400 border-b-4' : 'border-gray-400 border-b-2'}`}
      >
        <button
          className={`transition duration-300 hover:text-[#ffffff] py-3 ${activeTab === 'general' ? 'text-yellow-400' : 'text-gray-400'}`}
          onClick={() => {
            setActiveTab('general');
            router.push('/general-chat');
          }}
        >
          {t('Trip Chats')}
        </button>
      </div>
      <div
        className={`flex items-center xl:text-[18px] font-semibold justify-center basis-1/2 border-b-2 rounded ${activeTab === 'support' ? 'border-yellow-400 border-b-4' : 'border-gray-400 border-b-2'}`}
      >
        <button
          className={`transition duration-300 hover:text-[#ffffff] py-3 ${activeTab === 'support' ? 'text-yellow-400' : 'text-gray-400'}`}
          onClick={() => {
            setActiveTab('support');
            router.push('/support-chat');
          }}
        >
          {t('Support Chats')}
        </button>
      </div>
    </nav>
  );
}
