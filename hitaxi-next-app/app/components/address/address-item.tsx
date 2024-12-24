import React from 'react';

// Icons
import LocationIcon from '@/public/svg/address/location-icon.svg';
import EditIcon from '@/public/svg/address/edit.svg';

export const AddressItem = ({
  title,
  description,
  isBottom,
}: {
  title: string;
  description: string;
  isBottom?: boolean;
}) => {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex gap-[24px] items-center cursor-default">
          <LocationIcon className="absolute " />
          <div className="flex flex-col gap-[6px] ml-[70px]">
            <h3 className="text-[18px] font-[700]">{title}</h3>
            <span className=" dark:text-[#E0E0E0] text-[#616161] text-[14px] font-[500]">
              {description}
            </span>
          </div>
        </div>

        <EditIcon className="cursor-pointer hover:scale-105 transition-all" />
      </div>

      {isBottom ? (
        <span className="w-full h-0 border border-[#EEEEEE]  dark:border-[#35383F] block rounded-full"></span>
      ) : null}
    </>
  );
};
