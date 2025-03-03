import YearsIcon from '@/public/svg/driver-detail/years.svg';
import TripsIcon from '@/public/svg/driver-detail/trips.svg';
import RateIcon from '@/public/svg/driver-detail/rate.svg';
import { DriverProfile } from '@/app/core/types/Driver.type';
import { Skeleton } from '@nextui-org/react';

export default function ContentSection({ data, isLoading }: { data: DriverProfile | undefined; isLoading?: boolean }) {
  const scince = data?.memberSince ? new Date(data?.memberSince) : new Date();

  return (
    <>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] flex items-center justify-around gap-6 max-w-[400px] mx-auto">
        <div className="flex flex-col gap-1 justify-center items-center">
          <YearsIcon />
          <span className="mt-2 text-[18px] font-[700]">
            {data?.yearsOfMembership == 0 ? 'new' : data?.yearsOfMembership}
          </span>
          <span className="text-[12px] font-[200]">years</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <TripsIcon />
          <span className="mt-2 text-[18px] font-[700]">{data?.numTrips}</span>
          <span className="text-[12px] font-[200]">Trips</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <RateIcon />
          <span className="mt-2 text-[18px] font-[700]">{data?.rating}</span>
          <span className="text-[12px] font-[200]">Ratings</span>
        </div>
      </div>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] max-w-[400px] mx-auto p-6 flex flex-col justify-around">
        <div className="flex justify-between items-center">
          <span className="font-[200]">Member Since</span>
          <span className="text-[18px] font-[700]">
            {data?.memberSince ? scince.toLocaleDateString() : 'not found'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Car Model</span>
          <span className="text-[18px] font-[700]">{data?.carModel ? data?.carModel : 'not found'}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Plate Number</span>
          <span className="text-[18px] font-[700]">{data?.plateNum ? data?.plateNum : 'not found'}</span>
        </div>
      </div>
    </>
  );
}
