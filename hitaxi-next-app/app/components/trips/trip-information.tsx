'use client';

import { ClockIcon, CurrentLocation, LocationIcon, WalletIcon } from '../svgs';
import { IconWithBorder } from '../svgs/Icons';
import TripLiveMap from './trip-live-map';

type Props = {
  trip: {
    name: string;
    Vehicle: string;
    status: string;
    img: string;
    trip_id: number;
    plate_number: string;
    duration: string;
    cost: string;
    date: string;
    from: string;
    destination: string;
    distance: string;
  };
};

export default function TripInformation({ trip }: Props) {
  return (
    <div className="flex gap-y-3 flex-col w-[90%]  items-center">
      {/* Trip Details */}
      <div className="flex items-center w-full justify-between gap-x-2">
        <span className="flex items-center text-xs gap-x-2">
          <LocationIcon className="text-white w-4 h-4" />
          {trip.distance} km
        </span>
        <span className="flex items-center text-xs gap-x-2">
          <ClockIcon className="text-white w-4 h-4" />
          {trip.duration} mins
        </span>
        <span className="flex items-center text-xs gap-x-2">
          <WalletIcon className="text-white w-4 h-4" />${trip.cost}
        </span>
      </div>

      {/* Date and Time */}
      <div className="flex w-full justify-between text-smx items-center ">
        <span className="text-gray-300">Date & Time</span>
        <span>{trip.date}</span>
      </div>

      <hr className=" h-px border-0 w-full dark:bg-gray-700" />

      {/* Location Information */}
      <div className="flex self-start  justify-center  flex-col items-start">
        {/* From */}
        <div className="flex items-start gap-x-4">
          <span className="text-xs flex flex-col items-center">
            <IconWithBorder
              icon={<CurrentLocation className="text-dark1 w-3 h-3" />}
            />
            <div
              className="text-[0.25rem] text-dark7"
              style={{ lineHeight: '0.5rem', margin: '0' }}
            >
              |
            </div>
            <div
              className="text-[0.25rem] text-dark7"
              style={{ lineHeight: '0.5rem', margin: '0' }}
            >
              |
            </div>
          </span>

          <span>
            <p className="mb-1 text-xs">From</p>
            <p className="text-dark7 text-smx">{trip.from}</p>
          </span>
        </div>

        {/* Destination */}
        <div className="flex items-center gap-x-4">
          <IconWithBorder
            icon={<LocationIcon className="text-dark1 w-3 h-3" />}
          />
          <span>
            <p className="mb-1 text-xs">Destination</p>
            <p className="text-dark7 text-smx">{trip.destination}</p>
          </span>
        </div>
      </div>

      {trip.status == 'Active' && <TripLiveMap />}
    </div>
  );
}
