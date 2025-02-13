'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import cancelReasons from '@/public/mock_data/cancel-reasons.json';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import CancelTaxiModal from '@/app/components/modals/cancel-taxi-modal';
import { useCancelTrip } from '@/app/hooks/useCancelTrip';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useEditTrip } from '@/app/hooks/useEditTrip';
import { useDispatch } from 'react-redux';
import { ResetTripStates } from '@/app/lib/features/TripSlice';
import { resetState } from '@/app/lib/features/AddressSlice';
import { removeItem } from '@/app/core/utils/storage.service';

export default function Container() {
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const { mutate: EditTrip, isSuccess: isEditSuccess } = useEditTrip();
  const [reasons, setReasons] = useState<any>(
    cancelReasons.reduce((value, item) => {
      return Object.assign(value, { [item.key]: false });
    }, {})
  );
  const [otherReason, setOtherReason] = useState<string>('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const { mutate: CancelTrip, isSuccess: isCancelSuccess } = useCancelTrip();

  const router = useRouter();
  const dispatch = useDispatch();

  const handleChange = (key: string) => {
    const newValue = Object.assign(reasons, { [key]: !reasons[key] });
    setReasons({ ...newValue });
  };

  const handleSubmit = () => {
    CancelTrip({
      Body: { CancelReason: reasons, Others: otherReason },
      TripId: TripInformations.PendingTripResponseObj.id,
    });
    EditTrip({
      variables: {
        Status: 6,
      },
      tripId: TripInformations.PendingTripResponseObj.id,
    });
    removeItem('TaxiBookingStep');
  };

  useEffect(() => {
    if (isEditSuccess && isCancelSuccess) {
      router.push('home');
      // do something Here for clearing home page cash
      removeItem('TaxiBookinStep');
    }
  }, [isEditSuccess, isCancelSuccess, router, dispatch]);

  return (
    <>
      <div className="mt-6">
        <p>Please select the reason for cancellation:</p>

        {cancelReasons.map(({ key, description }, index) => (
          <label key={index} className="flex items-center text-sm cursor-pointer w-full py-3 mt-2">
            <input
              type="checkbox"
              checked={reasons[key]}
              onChange={() => handleChange(key)}
              className="mr-3 leading-tight border-primary accent-primary sbg-transparent border-1 rounded-lg w-6 h-6"
            />
            {description}
          </label>
        ))}
        <p className="mt-6 mb-4">Others</p>
        <div className="flex bg-dark2 p-3 rounded">
          <input
            className="flex-grow text-dark5 bg-transparent rounded-l-md focus:outline-none"
            placeholder="Other Reasons"
            value={otherReason}
            onChange={(e) => setOtherReason(e.target.value)}
          />
        </div>
      </div>

      <CustomBT title="Submit" onclick={() => setShowCancelModal(true)} />

      {showCancelModal && <CancelTaxiModal handleSubmit={handleSubmit} />}
    </>
  );
}
