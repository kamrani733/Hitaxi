'use client';

import React, { useEffect, useState } from 'react';
import SearchButton from './search-button';
import { useGetQuests } from '@/app/core/services/hooks/trip/useGetQuests';
import QuestItem from '@/app/components/items/quest-item';
import { QuestResponseType } from '@/app/core/types/quest.type';
import DriverQuestItem from '@/app/components/items/quest-item-driver';

export default function ActiveContainer() {
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const { Quests } = useGetQuests();
  console.log('Quests', Quests);
  return (
    <div>
      <SearchButton isRefetchEnabled={isRefetchEnabled} setIsRefetchEnabled={setIsRefetchEnabled} />
      {Quests &&
        isRefetchEnabled &&
        Quests.map((item: QuestResponseType) => <DriverQuestItem type="active" key={item.id} ItemObj={item} />)}
    </div>
  );
}
