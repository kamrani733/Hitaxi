'use client';

import { QuestResponseType } from '@/app/core/types/quest.type';
import React from 'react';
import QuestItem from '@/app/components/items/quest-item';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import LoadingHistory from '../../../common/loading/loading-history';

export default function CanceledContainer() {
  const { AllTrips, isLoading } = useGetAllTrips();
  const FilteredQuests = AllTrips && AllTrips.data.filter((item: QuestResponseType) => item.status === 6);

  return (
    <>
      {isLoading ? (
        <LoadingHistory />
      ) : FilteredQuests.length > 0 ? (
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
              pickupId: item.pickupId,
              dropOffId: item.dropOffId,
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
