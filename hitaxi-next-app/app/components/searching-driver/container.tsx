'use client';

import { useState } from 'react';
import DriverNotFound from './driver-not-found';
import TripConnectionScripts from './TripConnectionScripts';

export default function Container() {
  const [showNotFound, setShowNotFound] = useState<boolean>(false);
  return (
    <>
      <TripConnectionScripts setShowNotFound={setShowNotFound} />
      <DriverNotFound ShowModal={showNotFound} />
    </>
  );
}
