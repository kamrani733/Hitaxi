'use client';

import React, { useEffect, useState } from 'react';
import SwipeDownDrawer from '../../modals/swipe-down-drawer';
import Image from 'next/image';
import { MoodOptions } from '@/app/core/constants/mood-options';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useRouter } from 'next/navigation';
import { StarIcon } from '../../svgs';

type Driver = {
  userName: string;
  carModel: string;
  rating: string;
  plateNum: string;
  id: string;
  profileImageUrl: string;
  memberSince: string;
  licenseNumber: string;
  licenseImgUrl: string;
};

type MoodModalProp = {
  Driver: Driver;
  onSubmit: (mood: number) => void; // Pass the selected mood to the parent
  openModal: boolean;
  setOpenModal: (isOpen: boolean) => void;
};

const MoodOption = ({ src, onClick, isSelected }: { src: string; onClick: () => void; isSelected: boolean }) => {
  return (
    <div
      onClick={onClick}
      className={`w-[112px] h-[112px] max-w-screen-sm rounded-[40px] border-2 flex justify-center items-center transition-all cursor-pointer ${
        isSelected ? 'border-primary' : 'border-transparent'
      } hover:border-primary`}
    >
      <Image alt="" src={`/img/moods/${src}`} width={80} height={80} />
    </div>
  );
};

const SplitBorder = () => {
  return (
    <span className="max-w-screen-sm w-full h-0 border dark:border-dark3 border-gray-300 block rounded-full"></span>
  );
};

export default function YourReviewModal({ openModal, setOpenModal, Driver, onSubmit }: MoodModalProp) {
  const router = useRouter();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const handleSubmit = () => {
    if (selectedMood == null) {
      toast.error('Please Select Your mood');
      return;
    }

    onSubmit(selectedMood); // Pass the selected mood to the parent
    setOpenModal(false); // Close the mood modal
  };

  useEffect(() => {
    if (TripInformations.PendingTripResponseObj.id == undefined) {
      toast.error('please First Start your trip');
      router.push('home');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SwipeDownDrawer open={openModal} setOpen={setOpenModal}>
      <div className="max-w-screen-sm m-auto w-full h-[650px] overflow-scroll scrollbar-hide flex flex-col items-center gap-6">
        <h1 className="text-[24px]">Your Review</h1>
        <SplitBorder />

        <section className="w-full flex items-center p-2 justify-between">
          <div className="flex items-center justify-start gap-4">
            {Driver.profileImageUrl ? (
              <Image alt="driver image" src={Driver.profileImageUrl} className="rounded-full" height={40} width={40} />
            ) : (
              <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center">
                <span className="text-sm text-gray-600">No Image</span>
              </div>
            )}
            <div className="flex flex-col justify-start">
              <p className="font-bold">{Driver.userName}</p>
              <p className="text-sm text-dark7">{Driver.carModel}</p>
            </div>
          </div>
          <div className="flex flex-col items-end font-light text-sm gap-2">
            <span className="flex items-center gap-2">
              <StarIcon /> {Driver.rating}
            </span>
            <p>{Driver.plateNum}</p>
          </div>
        </section>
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
            onClick={handleSubmit}
            className="flex justify-center items-center text-dark3 cursor-pointer bg-primary rounded-[100px] font-[700] shadow-custom h-[58px] w-1/2"
          >
            Submit
          </button>
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
