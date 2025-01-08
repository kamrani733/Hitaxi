'use client';
import { useHeartBeats } from '@/app/hooks/useHeartBeats';
import { useEffect, useState } from 'react';

export default function HeartBeatScript() {
  const { mutate: postBeat } = useHeartBeats();
  useEffect(() => {
    console.log('HeartBeat:', 'HeartBeat Process Started');
  }, []);
  setInterval(() => {
    postBeat();
  }, 45000);
  return null;
}
