'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

// icons:
import ArrowIcon from '@/public/svg/quest/arrow.svg';
import FromIcon from '@/public/svg/quest/from.svg';
import ToIcon from '@/public/svg/quest/to.svg';
import LocationIcon from '@/public/svg/quest/location.svg';
import PriceIcon from '@/public/svg/quest/price.svg';
import TimeIcon from '@/public/svg/quest/time.svg';
import DashedIcon from '@/public/svg/quest/dashed-border.svg';
import toast from 'react-hot-toast';
import { useAcceptQuest } from '@/app/core/services/hooks/trip/useAcceptQuest';
import { Spinner } from '@heroui/react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { SetTripObj } from '@/app/lib/features/TripSlice';
import { useGetTripAddress } from '@/app/core/services/hooks/trip/useGetTripAddress';
import { QuestResponseType } from '@/app/core/types/quest.type';
import Image from 'next/image';
import { isValidUrl } from '@/app/config/validation';
import Item from '../profile/notification-setting/item';
import { calculateDuration } from '@/app/core/utils/calculateDuration';
import AvatarImg from '../common/avatar-img';

type Props = {
  ItemObj: QuestResponseType;
  type: 'completed' | 'cancelled' | 'lastTrips';
  handleSelect?: (value: any) => void;
};

export default function QuestItem({ ItemObj, type, handleSelect }: Props) {
  const { t } = useTranslation('quest');
  const [isClose, setIsClose] = useState<boolean>(true);
  const [maxHeight, setMaxHeight] = useState<number>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mutate: AcceptQuest, isPending, isSuccess, data } = useAcceptQuest();
  const { mutate: GetFromAddress, isPending: isLoadingFromAddress, data: fromAddress } = useGetTripAddress();
  const { mutate: GetToAddress, isPending: isLoadingToAddress, data: toAddress } = useGetTripAddress();
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
    if (!isClose) {
      GetFromAddress(ItemObj.pickupId);
      GetToAddress(ItemObj.dropOffId);
    }
  }, [isClose, GetFromAddress, ItemObj.dropOffId, ItemObj.pickupId, GetToAddress]);

  const CloseHandler = () => {
    setIsClose(!isClose);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success('You Accepted The Quest Successfully');
      dispatch(SetTripObj(data));
      router.push('/driver-home');
    }
  }, [isSuccess, data, router, dispatch]);

  const stratedTime = ItemObj.startedAt ? new Date(ItemObj.startedAt).toLocaleDateString() : '......';

  const Duration =
    ItemObj.startedAt && ItemObj.finshedAt ? calculateDuration(ItemObj.startedAt, ItemObj.finshedAt) : '';

  const AddressDetailParagraph = ({ children }: { children: React.ReactNode }) => {
    return (
      <p
        className="dark:text-gray-300 text-gray-800 font-medium text-[14px] w-full max-w-[150px] overflow-hidden text-ellipsis break-words"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
        }}
      >
        {children}
      </p>
    );
  };

  return (
    <div className="dark:bg-dark2 bg-white shadow-customLight rounded-[32px] h-fit mt-[22px] p-5 pb-0">
      <div className="flex justify-between items-center">
        <div className="flex gap-[20px] items-center">
          {ItemObj.driverProfileImgUrl && isValidUrl(ItemObj.driverProfileImgUrl) ? (
            <AvatarImg alt="driver image" src={ItemObj.driverProfileImgUrl} height={48} width={48} />
          ) : (
            <div className="rounded-full bg-gray-300 h-12 w-12 flex items-center justify-center">
              <span className="text-sm text-gray-600"></span>
            </div>
          )}

          <div className="items-center flex justify-center flex-col">
            <p className="text-[18px] font-bold">{ItemObj.driverName ? ItemObj.driverName : '..........'}</p>
            <p className="text-[16px] ">{ItemObj.plateNumber}</p>
          </div>
        </div>
        <div className={`items-end flex ${type == 'lastTrips' ? 'flex-col-reverse' : 'flex-col'} gap-3`}>
          <div
            onClick={
              type == 'lastTrips' && handleSelect
                ? () => handleSelect({ dropOffId: ItemObj.dropOffId, pickupId: ItemObj.pickupId })
                : () => {}
            }
            className={`text-[10px] font-semibold rounded-[6px]  text-white px-[10px] py-[6px] ${type == 'cancelled' && 'bg-red-500'} ${type == 'completed' && 'bg-green-500'} ${type == 'lastTrips' && 'bg-primary text-[15px] cursor-pointer hover:scale-105 transition-all'}`}
          >
            {type == 'cancelled' && t('Cancelled')}
            {type == 'completed' && t('Completed')}
            {type == 'lastTrips' && t('Select Again')}
          </div>
          {ItemObj.carModel && <p className="text-[16px] font-semibold">{ItemObj.carModel}</p>}
        </div>
      </div>
      <div className="w-full h-[2px] dark:bg-dark3 bg-gray-200  rounded-full mt-4"></div>

      <div
        ref={contentRef}
        className={`w-full overflow-hidden transition-all duration-500 ease-in-out ${isClose === false && 'mt-4'} `}
        style={{
          maxHeight: isClose ? '0px' : `${maxHeight}px`,
        }}
      >
        <div className="flex gap-5 justify-between max-sm:justify-center flex-wrap text-[16px]  font-[600]">
          <div className="flex items-center gap-[8px]">
            <LocationIcon className="stroke-black dark:stroke-gray-300" />
            <h3>{ItemObj.distance} {t('Distance')}</h3>
          </div>

          {(type === 'completed' || type === 'lastTrips') && Duration !== '' && (
            <div className="flex items-center gap-[8px]">
              <TimeIcon className="stroke-black dark:stroke-gray-300" />
              <h3>{Duration} {t('Duration')}</h3>
            </div>
          )}

          <div className="flex items-center gap-[8px]">
            <PriceIcon className="stroke-black dark:stroke-gray-300" />
            <h3>${ItemObj.totalCost} {t('Price')}</h3>
          </div>
        </div>
        <div className="flex justify-between mt-4">
          <h3 className="text-[14px] font-[500] dark:text-gray-300 text-gray-800 ml-1">{t('Date & Time')}</h3>
          <h3 className="text-[16px] font-[600] dark:text-gray-100 text-gray-600">{stratedTime}</h3>
        </div>
        <div className="w-full h-[2px] dark:bg-dark3 bg-gray-200 rounded-full mt-4"></div>

        <>
          <div className="mt-4 flex gap-5">
            <FromIcon />
            <div className="felx flex-col gap-[6px]">
              {isLoadingFromAddress || isLoadingToAddress ? (
                <Spinner className="mt-3" />
              ) : (
                <>
                  <h2 className="dark:text-white text-black font-bold text-[18px]">
                    {t('From')}: {fromAddress ? fromAddress.addressName : t('Not Found')}
                  </h2>
                  <AddressDetailParagraph>
                    {fromAddress ? fromAddress.addressDetail : t('Not Found')}
                  </AddressDetailParagraph>
                </>
              )}
            </div>
          </div>
          <DashedIcon className="ml-6" />
          <div className="flex gap-5">
            <ToIcon />
            <div className="felx flex-col gap-[6px]">
              {isLoadingFromAddress || isLoadingToAddress ? (
                <Spinner className="mt-3" />
              ) : (
                <>
                  <h2 className="dark:text-white text-black font-bold text-[18px]">
                    {t('To')}: {toAddress ? toAddress.addressName : t('Not Found')}
                  </h2>
                  <AddressDetailParagraph>{toAddress ? toAddress.addressDetail : t('Not Found')}</AddressDetailParagraph>
                </>
              )}
            </div>
          </div>
        </>

        {isPending && (
          <div className="w-full h-[50px] flex justify-center items-center">
            <Spinner />
          </div>
        )}
      </div>

      <div className="w-full h-[40px] cursor-pointer" onClick={CloseHandler}>
        <ArrowIcon
          className={`mt-4 m-auto cursor-pointer transition-all duration-700 transform ${isClose ? 'rotate-0' : 'rotate-180'} stroke-black dark:stroke-white`}
        />
      </div>
    </div>
  );
}
