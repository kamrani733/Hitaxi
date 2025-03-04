'use client';

import { QuestResponseType } from '@/app/core/types/quest.type';
import React from 'react';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import LoadingHistory from '../../common/loading/loading-history';
import DriverQuestItem from '../../items/quest-item-driver';

export default function ItemContainer({
  type,
  userId,
}: {
  type: 'active' | 'completed' | 'cancelled';
  userId: string;
}): JSX.Element {
  const { AllTrips, isLoading } = useGetAllTrips(userId);
  const FilteredQuests: QuestResponseType[] =
    type === 'completed'
      ? AllTrips && AllTrips.data.filter((item: QuestResponseType) => item.status === 5)
      : type === 'cancelled' && AllTrips && AllTrips.data.filter((item: QuestResponseType) => item.status === 6);

  return (
    <>
      {isLoading ? (
        <LoadingHistory />
      ) : FilteredQuests.length > 0 ? (
        FilteredQuests.map((item: QuestResponseType) => <DriverQuestItem type={type} key={item.id} ItemObj={item} />)
      ) : (
        <h2 className="text-center mt-10">
          You Dont Have Any
          {type === 'cancelled'
            ? <span className="text-red-500">Canceled</span> + ' Trip Yet'
            : <span className="text-orange-500">Completed</span> + 'Trip Yet'}
        </h2>
      )}
    </>
  );
}
