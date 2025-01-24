/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { getItem } from '@/app/core/utils/storage.service';
import { useHeartBeats } from '@/app/hooks/useHeartBeats';
import { useEffect } from 'react';

export default function HeartBeatScript() {
  const { mutate: postBeat } = useHeartBeats();
  var Sum = 0;
  const HeartBeat = () => {
    postBeat();
    // console.log('HeartBeat -', Sum);
    Sum++;
  };
  useEffect(() => {
    if (getItem('token')) {
      // console.log('HeartBeat:', 'HeartBeat Process Started');
      HeartBeat();
      setInterval(() => {
        HeartBeat();
      }, 45000);
    }
  }, []);

  return null;
}
