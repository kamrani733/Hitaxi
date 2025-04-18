'use client';

import { INTERVALS } from '@/app/config/config';
import { useSendLocation } from '@/app/core/services/hooks/trip/useSendLocation';
import { RootState } from '@/app/lib/store';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

type SendStatusProps = {
  restartIntervalFlag: boolean;
};
export default function SendStatus({ restartIntervalFlag }: SendStatusProps) {
  const { t } = useTranslation('home');
  const [lat, setLat] = useState<number | undefined>();
  const [lng, setLng] = useState<number | undefined>();
  const { mutate: SendLocation, data, isPending } = useSendLocation();
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const TripInformations = useSelector((state: RootState) => state.TripInformations.PendingTripResponseObj);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      setLat(latitude);
      setLng(longitude);
    });
  }, []);

  useEffect(() => {
    if (lat) {
      // toast.success(t('Continue to Destination'), { duration: 1500 });
      console.log(t('Continue to Destination'));
      setIsRefetchEnabled(true);
    }
  }, [lat, setIsRefetchEnabled, t]);

  useEffect(() => {
    // Whenever the restart flag changes, if conditions are met, start the interval.
    if (isRefetchEnabled && TripInformations && TripInformations.status === 3 && intervalRef.current === null) {
      intervalRef.current = window.setInterval(() => {
        SendLocation({
          Lat: lat?.toString(),
          Lng: lng?.toString(),
          TripId: TripInformations.id,
        });
      }, INTERVALS.DRIVER_LOCATION_UPDATE);
    }

    // Clean up if the flag changes or if dependencies update.
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRefetchEnabled, lat, lng, SendLocation, TripInformations, restartIntervalFlag]);

  return <h2>{t('Lat')} : {lat}</h2>;
}
