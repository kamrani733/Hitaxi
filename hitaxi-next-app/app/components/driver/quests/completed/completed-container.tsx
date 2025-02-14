'use client';
import { QuestResponseType } from '@/app/core/types/quest.type';
import { useGetQuests } from '@/app/core/services/hooks/trip/useGetQuests';
import React from 'react';
import QuestItem from '../quest-item';

export default function CompletedContainer() {
  const { Quests } = useGetQuests();
  const FilteredQuests = Quests && Quests.filter((item: QuestResponseType) => item.status === 5);
  return (
    <>
      {Quests ? (
        FilteredQuests.map((item: QuestResponseType) => (
          <QuestItem
            type="completed"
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
          You Dont Have Any <span className="text-orange-500">Completed</span> Trip Yet
        </h2>
      )}
    </>
  );
}
