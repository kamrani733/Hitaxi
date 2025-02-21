'use client';

import React, { useEffect, useState } from 'react';
import SearchButton from './search-button';
import { useGetQuests } from '@/app/core/services/hooks/trip/useGetQuests';
import QuestItem from '@/app/components/items/quest-item';
import { QuestResponseType } from '@/app/core/types/quest.type';

export default function ActiveContainer() {
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const { Quests } = useGetQuests();
  const FilteredQuests = Quests && Quests.filter((item: QuestResponseType) => item.status === 1);
  return (
    <div>
      <SearchButton isRefetchEnabled={isRefetchEnabled} setIsRefetchEnabled={setIsRefetchEnabled} />
      {Quests &&
        isRefetchEnabled &&
        FilteredQuests.map((item: QuestResponseType) => (
          <QuestItem
            type="active"
            key={item.id}
            ItemObj={{
              id: item.id,
              image: item.userImgUrl,
              fullName: item.fullName,
              ClientId: item.userId,
              distance: item.distance,
              time: '....',
              cost: item.finalCost,
              date: '....',
              pickupId: item.pickupId,
              dropOffId: item.dropOffId,
            }}
          />
        ))}
    </div>
  );
}
