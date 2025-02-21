'use client';

import ActiveContainer from './active/active-container';
import { Tab, Tabs } from '@nextui-org/tabs';
import CompletedContainer from './completed/completed-container';
import CanceledContainer from './canceled/canceled-container';
import { useQueryClient } from '@tanstack/react-query';
import { GetAllTrips } from '@/app/core/services/api/trip/all-trips';
import { useCallback, useEffect } from 'react';

export default function Container() {
  const queryClient = useQueryClient();

  const prefetchHistory = useCallback(async () => {
    await queryClient.prefetchQuery({
      queryKey: ['AllTrips'],
      queryFn: GetAllTrips,
    });
  }, [queryClient]);

  useEffect(() => {
    prefetchHistory();
  }, [prefetchHistory]);

  return (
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
        key="ActiveNow"
        title={
          <div className="flex items-center space-x-2">
            <span>Active Now</span>
          </div>
        }
      >
        <ActiveContainer />
      </Tab>
      <Tab
        key="Completed"
        title={
          <div className="flex items-center space-x-2">
            <span>Completed</span>
          </div>
        }
      >
        <CompletedContainer />
      </Tab>
      <Tab
        key="Cancelled"
        title={
          <div className="flex items-center space-x-2">
            <span>Cancelled</span>
          </div>
        }
      >
        <CanceledContainer />
      </Tab>
    </Tabs>
  );
}
