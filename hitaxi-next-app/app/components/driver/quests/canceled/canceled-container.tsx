'use client';
import { QuestResponseType } from '@/app/core/types/quest.type';
import { useGetQuests } from '@/app/core/services/hooks/trip/useGetQuests';
import React from 'react';
import QuestItem from '../quest-item';

export default function CanceledContainer() {
  const { Quests } = useGetQuests();
  const FilteredQuests = Quests && Quests.filter((item: QuestResponseType) => item.status === 6);
  return (
    <>
      {FilteredQuests.length > 0 ? (
        FilteredQuests.map((item: QuestResponseType) => (
          <QuestItem
            type="cancelled"
            key={item.id}
            ItemObj={{
              id: item.id,
              image: null,
              ClientName: '....',
              ClientId: item.userId,
              distance: item.distance,
              time: '....',
              cost: item.finalCost,
              date: '....',
            }}
          />
        ))
      ) : (
        <h2 className="text-center mt-10">
          You Dont Have Any <span className="text-red-500">Canceled</span> Trip Yet
        </h2>
      )}
    </>
  );
}
