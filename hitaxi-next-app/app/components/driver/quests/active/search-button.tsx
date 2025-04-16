'use client';

import { Spinner } from "@heroui/react";
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useTranslation } from 'react-i18next';

export default function SearchButton({
  loading,
  lat,
  handleCancelSearch,
  handleSearchQuest,
}: {
  loading: boolean;
  lat: number | undefined;
  handleCancelSearch: () => void;
  handleSearchQuest: () => void;
}) {
  const { t } = useTranslation('quest');

  return (
    <>
      {loading ? (
        <div className="flex justify-center flex-col items-center mt-10 gap-4">
          <span className="text-primary">{t('Making you Online')}</span>
          <Spinner />
        </div>
      ) : lat ? (
        // <QuestItem ItemObj={ItemObj} type="active" />
        (<div className="flex items-center gap-5 justify-center mt-3 text-[18px]">
          <div className="flex gap-2 items-center">
            {t('You Are Online')} <div className="bg-green-500 text-white rounded-full w-3 h-3 animate-blink"></div>
          </div>
          <button className="text-[12px] bg-red-500 px-3 py-1 rounded-[6px]" onClick={handleCancelSearch}>
            {t('Be Offline')}
          </button>
        </div>)
      ) : (
        <CustomBT title={t('Search For Quests')} style={{ marginTop: '10px' }} onclick={handleSearchQuest} />
      )}
    </>
  );
}
