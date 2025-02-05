/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { getItem } from '@/app/core/utils/storage.service';
import { RootState } from '@/app/lib/store';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

export default function CheckStepScript() {
  const AllStore = useSelector((state: RootState) => state.TripInformations);
  const CurrentStep = getItem('TaxiBookingStep');
  const router = useRouter();
  const pathname = usePathname();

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
  /* if (
    CurrentStep.step === 'select-car' &&
    pathname !== '/select-car' &&
    pathname !== '/add-promo' &&
    pathname !== '/payment-method'
  ) {
    router.push('/select-car');
  } */

  /*  if (CurrentStep.step === 'select-payment') {
    router.push('/payment-method');
  } */

  /* useEffect(() => {
    console.log('Status', { 1: AllStore, 2: CurrentStep });
  }, []); */
  return null;
}
