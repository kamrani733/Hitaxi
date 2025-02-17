'use client';

import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import { getItem } from '@/app/core/utils/storage.service';
import { useRouter } from 'next/navigation';

export default function CheckStepScript() {
  const CurrentStep = getItem('TaxiBookingStep');
  const router = useRouter();
  const { AllTrips } = useGetAllTrips();

  if (CurrentStep == null) {
    return null;
  }
  if (CurrentStep.step === 'select-car' || CurrentStep.step === 'select-payment') {
    router.push('select-car');
  }
  if (CurrentStep.step === 'search-driver') {
    router.push('searching-driver');
  }
  if (CurrentStep.step === 'trip') {
    router.push('trip');
  }

  return null;
}
