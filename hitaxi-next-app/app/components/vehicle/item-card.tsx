'use client';

import { useDisclosure } from '@nextui-org/react';
import DeleteModal from '../common/modal/delete-modal';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';

//icons :
import MoreIcon from '@/public/svg/more-dot.svg';
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';

type ItemObjType = {
  CarModel: string;
  CarType: string;
  CarNumber: string;
};

export const ItemCard = ({ isBottom, ItemObj }: { ItemObj: ItemObjType; isBottom?: boolean }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isDropOpen, setIsDropOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const toggleDropdown = () => {
    setIsDropOpen(!isDropOpen);
  };

  function DeleteHandler(onClose: () => void) {
    alert('deleted');
  }

  // Handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="flex items-center justify-between mt-6">
        <div className="flex flex-col gap-[6px] ml-2">
          <h3 className="text-[15px] font-[700]">{ItemObj.CarModel}</h3>
          <div className="flex gap-4">
            <div className="flex gap-2 items-center">
              <CarIcon className="dark:stroke-white stroke-black" />
              <span>{ItemObj.CarType}</span>
            </div>
            <div className="flex gap-2 items-center">
              <PlateIcon className="dark:fill-white fill-black w-5" />
              <span>{ItemObj.CarNumber}</span>
            </div>
          </div>
        </div>

        <div className="relative inline-block text-left">
          <div ref={dropdownRef}>
            <button
              className="flex items-center justify-center hover:scale-105 transition-all "
              onClick={toggleDropdown}
            >
              <span role="separator" className="text-[20px] mb-2">
                <MoreIcon className="dark:fill-white fill-black" />
              </span>
            </button>
          </div>

          {isDropOpen && (
            <div
              className="origin-top-right z-50 absolute right-0 mt-2 w-fit text-center rounded-md shadow-lg dark:bg-dark1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="menu-button"
              ref={dropdownRef}
            >
              <div className="py-1" role="none">
                <div
                  onClick={() => {
                    alert('Updating');
                  }}
                  className="cursor-pointer text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:text-white dark:hover:bg-blue-500 transition duration-150 ease-in-out rounded-md p-2"
                >
                  Edit
                </div>
                <div
                  onClick={() => {
                    onOpen();
                    toggleDropdown();
                  }}
                  className="cursor-pointer text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white transition duration-150 ease-in-out rounded-md p-2"
                >
                  Delete
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isBottom ? (
        <span className="w-full h-0 border border-[#EEEEEE]  dark:border-[#35383F] block rounded-full mt-3"></span>
      ) : null}

      <DeleteModal DeleteHandler={DeleteHandler} isOpen={isOpen} onOpenChange={onOpenChange} Title={'d'} />
    </>
  );
};
