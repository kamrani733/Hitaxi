'use client';
import React, { useState } from 'react';
import YourReviewModal from './your-review-modal';
import CustomBT from '../common/Button/Custom-BT';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { ResetTripStates } from '@/app/lib/features/TripSlice';

export default function Container() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState<boolean>(false);

  const AddReviewHandler = () => {
    setOpenModal(true);
  };
  const SkipHandler = () => {
    router.push('/home');
    dispatch(ResetTripStates());
  };

  return (
    <div>
      <div className="flex justify-center gap-6">
        <CustomBT title="Skip" onclick={SkipHandler} />
        <CustomBT title="Add Review" onclick={AddReviewHandler} />
      </div>

      <YourReviewModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
}
