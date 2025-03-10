'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import useGetAddresses from '@/app/core/services/hooks/address/useGetAddresses';
import { Spinner } from '@heroui/react';
import { useMap } from '../providers/MapProvider.client';
import { useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import { A11y } from 'swiper/modules';

type AddressObjType = {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
};

interface savedLocation {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
}

interface LocationFabProps {
  onLocationClick: () => { savedLocation: savedLocation };
}
export default function SlidingFab() {
  const { setCurrentLocation } = useMap();
  const { Addresses, isLoading } = useGetAddresses();
  const [isClicked, setIsClicked] = useState(false);

  interface LocationParams {
    lat: number;
    lng: number;
    id: string;
  }

  const setLocation = ({ lat, lng, id }: LocationParams) => {
    setCurrentLocation({ lat, lng, id });
    setIsClicked(true);
  };

  return (
    <>
      {isLoading ? (
        <Spinner className="m-auto" />
      ) : Addresses?.data.message ? (
        <h1 className="text-[18px] m-auto">{Addresses?.data.message}</h1>
      ) : (
        <Swiper
          modules={[A11y]}
          slidesPerView="auto"
          spaceBetween={10}
          touchRatio={1}
          touchEventsTarget="container"
          touchStartPreventDefault={false}
          touchReleaseOnEdges={true}
          className=" "
        >
          {Addresses?.data.map((item: AddressObjType, index: number) => (
            <SwiperSlide key={index} style={{ width: 'auto' }}>
              <button
                onClick={() =>
                  setLocation({
                    lat: parseFloat(item.lat),
                    lng: parseFloat(item.lng),
                    id: item.id,
                  })
                }
                className="border  flex items-center bg-transparent bg-white dark:bg-transparent backdrop-blur-[30px] bg-opacity-20 z-100 transition-all duration-300 border-yellow-500 text-yellow-500 rounded-full shadow-lg px-3 py-2 flex-shrink-0"
              >
                <FontAwesomeIcon icon={faLocationDot} className="text-yellow-500" />
                <span className="text-xs px-1">{item.addressName}</span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </>
  );
}
