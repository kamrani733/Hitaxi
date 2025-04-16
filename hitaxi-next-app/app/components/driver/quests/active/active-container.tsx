'use client';

import SearchButton from './search-button';
import { useGetQuests } from '@/app/core/services/hooks/trip/useGetQuests';
import { QuestResponseType } from '@/app/core/types/quest.type';
import DriverQuestItem from '@/app/components/items/quest-item-driver';
import { useTranslation } from 'react-i18next';

export default function ActiveContainer({
  loading,
  isRefetchEnabled,
  lat,
  handleCancelSearch,
  handleSearchQuest,
}: {
  loading: boolean;
  isRefetchEnabled: boolean;
  lat: number | undefined;
  handleCancelSearch: () => void;
  handleSearchQuest: () => void;
}) {
  const { t } = useTranslation('quest');
  const { Quests } = useGetQuests();
  console.log('Quests', Quests);
  return (
    <div>
      <SearchButton
        handleCancelSearch={handleCancelSearch}
        handleSearchQuest={handleSearchQuest}
        loading={loading}
        lat={lat}
      />
      {Quests &&
        isRefetchEnabled &&
        Quests.map((item: QuestResponseType) => <DriverQuestItem type="active" key={item.id} ItemObj={item} />)}
    </div>
  );
}
