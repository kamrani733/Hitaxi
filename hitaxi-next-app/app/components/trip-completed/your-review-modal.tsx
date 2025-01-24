/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect, useState } from 'react';
import SwipeDownDrawer from '../modals/swipe-down-drawer';
import Image from 'next/image';
import { MoodOptions } from '@/app/core/constants/mood-options';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useRouter } from 'next/navigation';
import { useSetUserReview } from '@/app/hooks/useSetUserReview';
import { useDispatch } from 'react-redux';
import { ResetTripStates } from '@/app/lib/features/TripSlice';

type Driver = {
  name: string;
  vehicle: string;
  starNumber: string;
  plateNumber: string;
  id: string;
  img: string;
};

type MoodModalProp = {
  Driver?: Driver;
  onSubmit?: (mood?: string) => void;
  openModal: boolean;
  setOpenModal: (B: boolean) => void;
};

const MoodOption = ({ src, onClick, isSelected }: { src: string; onClick: () => void; isSelected: boolean }) => {
  return (
    <div
      onClick={onClick}
      className={`w-[112px] h-[112px] rounded-[40px] border-2 flex justify-center items-center transition-all cursor-pointer ${
        isSelected ? 'border-primary' : 'border-transparent'
      } hover:border-primary`}
    >
      <Image alt="" src={`/img/moods/${src}`} width={80} height={80} />
    </div>
  );
};

const SplitBorder = () => {
  return <span className="w-full h-0 border dark:border-dark3 border-gray-300 block rounded-full"></span>;
};

export default function YourReviewModal({ Driver, onSubmit, openModal, setOpenModal }: MoodModalProp) {
  const router = useRouter();
  const dispatch = useDispatch();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [rating, setRating] = useState(0);
  const { mutate: SetUserReview, isPending, isSuccess } = useSetUserReview();

  const handleSubmit = () => {
    if (selectedMood == null) {
      toast.error('Please Select Your mood');
      return null;
    }

    SetUserReview({
      Score: rating,
      TripId: TripInformations.PendingTripResponseObj.id,
      Mood: selectedMood,
    });
    isPending ? toast.loading('Adding Your Review ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

    console.log({
      Score: rating,
      TripId: TripInformations.PendingTripResponseObj.id,
      Mood: selectedMood,
    });

    if (isSuccess) {
      toast.success('Thanks For Your Review !');
      router.push('/home');
      dispatch(ResetTripStates());
    }
  };

  const handleStarClick = (stars: number) => {
    setRating(stars);
  };

  useEffect(() => {
    if (TripInformations.PendingTripResponseObj.id == undefined) {
      toast.error('please First Start your trip');
      router.push('home');
    }
  }, []);

  return (
    <SwipeDownDrawer open={openModal} setOpen={setOpenModal}>
      <div className="m-auto max-w-screen-sm w-full h-[650px] overflow-scroll scrollbar-hide flex flex-col items-center gap-6">
        <h1 className="text-[24px]">Your Review</h1>
        <SplitBorder />

        {/* <div className="flex items-center justify-between w-full">
          <div className="flex gap-5 ">
            <Image
              src={Driver?.img ? Driver.img : '/'}
              className="rounded-full min-w-[60px] max-h-[60px]"
              alt=""
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[6px] ">
              <span className="text-[18px] font-[700]">{Driver?.name}</span>
              <span className="text-[14px] font-[200]">{Driver?.vehicle}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center justify-end">
              <span className="text-[14px] font-[200]">{Driver?.starNumber}</span>
              <RateIcon />
            </div>
            <span className="text-[14px]">{Driver?.plateNumber}</span>
          </div>
        </div>
        <SplitBorder /> */}

        <p className="text-dark8 text-[16px] text-center">Rate your driver :</p>
        <div className="flex justify-center gap-2 my-0">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleStarClick(star)}
              className={`text-3xl ${rating >= star ? 'text-yellow-500' : 'text-gray-400'}`}
            >
              ★
            </button>
          ))}
        </div>

        <SplitBorder />

        <div className="flex flex-col gap-3 items-center">
          <span className="text-[24px] font-[700]">What&apos;s Your Mood!</span>
          <span className="font-[200]">about this trip?</span>
        </div>
        <div className="w-full flex flex-wrap gap-[22px] justify-center">
          {MoodOptions.map((item) => (
            <MoodOption
              key={item.id}
              src={item.src}
              isSelected={selectedMood === item.key}
              onClick={() => setSelectedMood(item.key)}
            />
          ))}
        </div>

        <SplitBorder />
        <div className="w-full flex gap-5 mb-[40px]">
          <button
            onClick={() => setOpenModal(false)}
            className="flex justify-center items-center text-white cursor-pointer bg-dark3 rounded-[100px] font-[700] shadow-customLight h-[58px] w-1/2"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSubmit()}
            className="flex justify-center items-center text-dark3 cursor-pointer bg-primary rounded-[100px] font-[700] shadow-custom h-[58px] w-1/2"
          >
            Submit
          </button>
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
