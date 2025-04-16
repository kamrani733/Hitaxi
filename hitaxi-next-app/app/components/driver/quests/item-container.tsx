'use client';

import { QuestResponseType } from '@/app/core/types/quest.type';
import React, { useCallback, useEffect, useState } from 'react';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import LoadingHistory from '../../common/loading/loading-history';
import DriverQuestItem from '../../items/quest-item-driver';
import useGetHistory from '@/app/core/services/hooks/trip/useGetHistory';
import { useQueryClient } from '@tanstack/react-query';
import { GetHistory } from '@/app/core/services/api/trip/history';
import CustomPagination from '../../common/pagination';
import { useTranslation } from 'react-i18next';

export default function ItemContainer({
  type,
  userId,
}: {
  type: 'active' | 'completed' | 'cancelled';
  userId: string;
}): JSX.Element {
  const { t } = useTranslation('quest');
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;
  const status = type === 'cancelled' ? 6 : 5;
  const { History, isLoading } = useGetHistory(userId, currentPage, pageSize, status);

  const totalPages = Math.ceil(History?.data.totalCount / pageSize);

  const prefetchHistory = useCallback(
    async (statusForRefetch: number) => {
      await queryClient.prefetchQuery({
        queryKey: ['History', currentPage + 1, statusForRefetch],
        queryFn: () => GetHistory(userId, currentPage + 1, pageSize, statusForRefetch),
      });
    },
    [currentPage, queryClient, userId]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    queryClient.invalidateQueries({ queryKey: ['History'] });
    prefetchHistory(status);
  }, [currentPage, queryClient, prefetchHistory, status]);

  return (
    <>
      {isLoading ? (
        <LoadingHistory />
      ) : History && History.data.trips.length > 0 ? (
        <>
          {History.data.trips.map((item: QuestResponseType) => (
            <DriverQuestItem type={type} key={item.id} ItemObj={item} />
          ))}
          {totalPages > 1 && (
            <div className="mt-5 m-auto w-fit">
              <CustomPagination initialPage={currentPage} onChange={setCurrentPage} total={totalPages} />
            </div>
          )}
        </>
      ) : (
        <h2 className="text-center mt-10">
          {t("You Dont Have Any")}
          {type === 'cancelled' ? (
            <span className="text-red-500"> {t('Canceled')} </span>
          ) : (
            <span className="text-orange-500"> {t('Completed')} </span>
          )}
          {t('Trip Yet')}
        </h2>
      )}
    </>
  );
}
