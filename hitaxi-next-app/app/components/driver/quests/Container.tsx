'use client';

import ActiveContainer from './active/active-container';
import { Tab, Tabs } from '@heroui/tabs';
import { useQueryClient } from '@tanstack/react-query';
import { GetAllTrips } from '@/app/core/services/api/trip/all-trips';
import { useCallback, useEffect, useState } from 'react';
import ItemContainer from './item-container';
import { useSendLocation } from '@/app/core/services/hooks/trip/useSendLocation';
import toast from 'react-hot-toast';
import { INTERVALS } from '@/app/config/config';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import LoadingHistory from '../../common/loading/loading-history';
import { useTranslation } from 'react-i18next';
import { getItem, removeItem, setItem } from '@/app/core/utils/storage.service';

export default function Container() {
  const { t } = useTranslation('quest');
  const queryClient = useQueryClient();
  const { User, isLoading: isUserLoading } = useGetUser();
  const prefetchHistory = useCallback(async () => {
    if (!isUserLoading && User) {
      await queryClient.prefetchQuery({
        queryKey: ['AllTrips'],
        queryFn: () => GetAllTrips(User.id),
      });
    }
  }, [queryClient, User, isUserLoading]);

  useEffect(() => {
    prefetchHistory();
  }, [prefetchHistory]);

  //
  // search quest ==>
  //

  const [lat, setLat] = useState<number | undefined>(
    getItem('DriverLocation')?.lat ? parseFloat(getItem('DriverLocation').lat) : undefined
  );
  const [lng, setLng] = useState<number | undefined>(
    getItem('DriverLocation')?.lng ? parseFloat(getItem('DriverLocation').lng) : undefined
  );
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const { mutate: SendLocation } = useSendLocation();

  const handleSearchQuest = () => {
    setLoading(true);

    navigator.geolocation.getCurrentPosition((position) => {
      setLat(position.coords.latitude);
      setLng(position.coords.longitude);
    });

    setTimeout(() => {
      setLoading(false);
    }, 10000);
  };

  const handleCancelSearch = () => {
    setLat(undefined);
    setLng(undefined);
    setIsRefetchEnabled(false);
    removeItem('DriverLocation');
    toast(t("Now you're Offline"), { duration: 1500 });
  };

  useEffect(() => {
    if (lat) {
      setItem('DriverLocation', { lat: lat.toString(), lng: lng?.toString() });
      toast.success(t("Now you're Online"), { duration: 1500 });
      setLoading(false);
      setIsRefetchEnabled(true);
    }
  }, [lat, lng, setIsRefetchEnabled, t]);

  useEffect(() => {
    let intervalId: number | undefined;

    if (isRefetchEnabled) {
      intervalId = window.setInterval(async () => {
        SendLocation({ Lat: lat?.toString(), Lng: lng?.toString() });
        queryClient.invalidateQueries({ queryKey: ['Quests'] });
      }, INTERVALS.QUEST_UPDATE_DRIVER_LOCATION);
    }

    return () => clearInterval(intervalId);
  }, [isRefetchEnabled, lat, lng, SendLocation, queryClient]);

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
            <span>{t('Active Now')}</span>
          </div>
        }
      >
        <ActiveContainer
          handleCancelSearch={handleCancelSearch}
          handleSearchQuest={handleSearchQuest}
          lat={lat}
          loading={loading}
          isRefetchEnabled={isRefetchEnabled}
        />
      </Tab>
      <Tab
        key="Completed"
        title={
          <div className="flex items-center space-x-2">
            <span>{t('Completed')}</span>
          </div>
        }
      >
        {isUserLoading ? <LoadingHistory /> : <ItemContainer type="completed" userId={User.id} />}
      </Tab>
      <Tab
        key="Cancelled"
        title={
          <div className="flex items-center space-x-2">
            <span>{t('Cancelled')}</span>
          </div>
        }
      >
        {isUserLoading ? <LoadingHistory /> : <ItemContainer type="cancelled" userId={User.id} />}
      </Tab>
    </Tabs>
  );
}
