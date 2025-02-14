'use client';

import { useSendLocation } from '@/app/core/services/hooks/trip/useSendLocation';
import { RootState } from '@/app/lib/store';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

export default function SendStatus() {
  const [lat, setLat] = useState<number | undefined>();
  const [lng, setLng] = useState<number | undefined>();
  const { mutate: SendLocation, data, isPending } = useSendLocation();
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const TripInformations = useSelector((state: RootState) => state.TripInformations.PendingTripResponseObj);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      setLat(latitude);
      setLng(longitude);
    });
  }, []);

  useEffect(() => {
    if (lat) {
      toast.success('Continue to Destination', { duration: 1500 });
      setIsRefetchEnabled(true);
    }
  }, [lat, setIsRefetchEnabled]);

  useEffect(() => {
    let intervalId: number | undefined;

    if (isRefetchEnabled) {
      intervalId = window.setInterval(async () => {
        SendLocation({ Lat: lat?.toString(), Lng: lng?.toString(), TripId: TripInformations.id });
      }, 5000);
    }

    return () => clearInterval(intervalId);
  }, [isRefetchEnabled, lat, lng, SendLocation, TripInformations]);

  return <h2>Lat : {lat}</h2>;
}
