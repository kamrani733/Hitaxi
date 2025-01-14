'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import BackNav from '@/app/components/navbars/back-nav';
import cancelReasons from '@/public/mock_data/cancel-reasons.json';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import CancelTaxiModal from '@/app/components/modals/cancel-taxi-modal';
import { useCancelTaxi } from '@/app/hooks/useCancelTaxi';

export default function CancelBooking() {
  const [reasons, setReasons] = useState<{ [key: string]: boolean}>(cancelReasons.reduce((value, item) => {
    return Object.assign(value, { [item.key]: false });
  }, {}));
  const [otherReason, setOtherReason] = useState<string>('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const { mutate: CancelTaxiMutate } = useCancelTaxi();

  const router = useRouter();

  const handleBack = () => {
    router.push('/home/trip');
  };

  const handleChange = (key: string) => {
    const newValue = Object.assign(reasons, { [key]: !reasons[key] });
    setReasons({ ...newValue });
  }

  const handleSubmit = () => {
    CancelTaxiMutate({
      id: '57e84f70-2c1a-4cd4-a158-989d9d55ef37',
      reasons
    });
  }

  return (
    <>
      <BackNav headerName="Cancel Taxi" onClick={handleBack} />
      <div className="mt-16">
        <p>Please select the reason for cancellation:</p>
            
        {cancelReasons.map(({ key, description }, index) => (
          <label
            key={index}
            className="flex items-center text-sm cursor-pointer w-full py-3 mt-2">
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

      <CustomBT
        title="Submit"
        onclick={() => setShowCancelModal(true)}
      />

      {showCancelModal && (
        <CancelTaxiModal handleSubmit={handleSubmit} />
      )}
    </>
  );
}
