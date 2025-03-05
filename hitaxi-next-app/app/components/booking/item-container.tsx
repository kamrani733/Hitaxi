'use client';

import { QuestResponseType } from '@/app/core/types/quest.type';
import React from 'react';
import QuestItem from '../items/quest-item';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import LoadingHistory from '../common/loading/loading-history';
import useGetHistory from '@/app/core/services/hooks/trip/useGetHistory';
import { Pagination } from '@nextui-org/react';

export default function ItemContainer({
  type,
  userId,
}: {
  type: 'completed' | 'cancelled';
  userId: string;
}): JSX.Element {
  const pageNubmer = 1;
  const pageSize = 2;
  const status = type === 'cancelled' ? 6 : 5;

  const { History, isLoading } = useGetHistory(userId, pageNubmer, pageSize, status);

  return (
    <>
      {isLoading ? (
        <LoadingHistory />
      ) : History && History.data.trips ? (
        <>
          {History.data.trips.map((item: QuestResponseType) => (
            <QuestItem type={type} key={item.id} ItemObj={item} />
          ))}
          <Pagination initialPage={1} total={10} />
        </>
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
