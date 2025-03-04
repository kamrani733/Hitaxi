'use client';

import { Tab, Tabs } from '@nextui-org/tabs';
import { useQueryClient } from '@tanstack/react-query';
import { GetAllTrips } from '@/app/core/services/api/trip/all-trips';
import { useCallback, useEffect } from 'react';
import ItemContainer from './item-container';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

export default function Container() {
  const queryClient = useQueryClient();
  const { User, isLoading: isUserLoading } = useGetUser();
  const prefetchHistory = useCallback(async () => {
    if (!isUserLoading && User) {
      await queryClient.prefetchQuery({
        queryKey: ['AllTrips'],
        queryFn: () => GetAllTrips(User.id),
      });
    }
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [queryClient]);

  useEffect(() => {
    prefetchHistory();
  }, [prefetchHistory]);

  return (
    isUserLoading && (
      <Tabs
        aria-label="Options"
        color="primary"
        variant="underlined"
        className="mt-[20px] w-full"
        classNames={{
          tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-divider',
          cursor: 'w-full bg-primary h-1 rounded-full',
          tab: 'px-0 h-12',
          tabContent: 'group-data-[selected=true]:text-primary text-[18px]',
        }}
      >
        <Tab
          key="Completed"
          title={
            <div className="flex items-center space-x-2">
              <span>Completed</span>
            </div>
          }
        >
          <ItemContainer type="completed" userId={User.id} />
        </Tab>
        <Tab
          key="Cancelled"
          title={
            <div className="flex items-center space-x-2">
              <span>Cancelled</span>
            </div>
          }
        >
          <ItemContainer type="cancelled" userId={User.id} />
        </Tab>
      </Tabs>
    )
  );
}
