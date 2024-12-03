'use client';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { DriverImage } from '../svgs';
import TripInformation from './trip-information';

type Trip = {
  name: string;
  distance: string;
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
};

type Props = {
  trip: Trip;
};

export default function TripCard({ trip }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Define dynamic background color based on status
  const getStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      completed: 'bg-green-500 text-white',
      cancelled: 'bg-red-500 text-white',
      active: 'bg-primary text-dark1',
    };
    return statusColors[status.toLowerCase()] || 'bg-gray-500';
  };

  const toggleCard = () => setIsExpanded((prev) => !prev);

  return (
    <li className="flex flex-col items-center gap-1 p-2 rounded-3xl dark:bg-dark2 shadow-customLight bg-white cursor-pointer">
      {/* Card Header */}
      <div className="flex w-[90%] items-center justify-around gap-x-2">
        {/* Driver Info */}
        <div className="flex items-center gap-x-3 w-full">
          <DriverImage width={50} height={50} className="rounded-full" />
          <div>
            <div className="text-sml">{trip.name}</div>
            <div className="mt-2 text-smx text-gray-300">{trip.Vehicle}</div>
          </div>
        </div>

        {/* Trip Status and Plate Number */}
        <div className="flex flex-col items-end w-full">
          <span
            className={`${getStatusColor(trip.status)} p-1 w-12 text-center text-sx font-bold rounded-md`}
          >
            {trip.status}
          </span>
          <div className="mt-1 text-smx">{trip.plate_number}</div>
        </div>
      </div>

      {/* Divider */}
      <hr className="w-[90%] my-2 h-px  border-0 dark:bg-gray-700" />

      {/* Toggle Content */}
      {!isExpanded && (
        <FontAwesomeIcon
          icon={faChevronDown}
          className="mt-1 text-gray-300 cursor-pointer"
          onClick={toggleCard}
        />
      )}
      {/* Expanded Content */}
      {isExpanded && <TripInformation trip={trip} />}

      {isExpanded && (
        <FontAwesomeIcon
          icon={faChevronUp}
          className="mt-1 text-gray-300 text-smx cursor-pointer"
          onClick={toggleCard}
        />
      )}
    </li>
  );
}
