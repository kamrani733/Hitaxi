'use client';

import { useDisclosure } from '@nextui-org/react'; 
import DeleteModal from '../common/modal/delete-modal';
import React, { useEffect, useRef, useState } from 'react';

// Icons:
import MoreIcon from '@/public/svg/more-dot.svg';
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';

type ItemObjType = {
  id: string;
  driverId: string;
  model: string;
  plateNum: string;
  vehicleType: number;
  numTrip: number;
  status: number;
  confirmedStatus: number;
};

export const ItemCard = ({ isBottom, ItemObj }: { ItemObj: ItemObjType; isBottom?: boolean }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isDropOpen, setIsDropOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const toggleDropdown = () => {
    setIsDropOpen(!isDropOpen);
  };

  function DeleteHandler(onClose: () => void) {
    alert(`Vehicle ${ItemObj.model} deleted`);
    onClose();
  }

  function DeactiveHandler(onClose: () => void) {
    alert(`Vehicle ${ItemObj.model} deactivated`);
    onClose();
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
      <div className="flex items-center border-b pb-5 border-light0 justify-between mt-3">
        <div className="flex flex-col gap-[6px] ml-2">
          <h3 className="text-[15px] font-[700]">{ItemObj.model}</h3>
          <div className="flex gap-4">
            <div className="flex gap-2 items-center">
              <CarIcon className="dark:stroke-light0 stroke-dark" />
              <span>Type: {ItemObj.vehicleType}</span>
            </div>
            <div className="flex gap-2 items-center">
              <PlateIcon className="dark:fill-light0 fill-dark w-5" />
              <span>Plate: {ItemObj.plateNum}</span>
            </div>
          </div>
        </div>

        <div className="relative inline-block text-left">
          <div ref={dropdownRef}>
            <button
              className="flex items-center justify-center hover:scale-105 transition-all"
              onClick={toggleDropdown}
            >
              <span role="separator" className="text-[20px] mb-2">
                <MoreIcon className="dark:fill-white fill-dark" />
              </span>
            </button>
          </div>

          {isDropOpen && (
            <div
              className="origin-top-right z-50 absolute right-0 mt-2 w-fit text-center rounded-md shadow-lg dark:bg-dark1 bg-light0 ring-1 ring-dark ring-opacity-5 focus:outline-none"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="menu-button"
              ref={dropdownRef}
            >
              <div className="py-1" role="none">
                <div
                  onClick={() => alert(`Editing ${ItemObj.model}`)}
                  className="cursor-pointer text-light0 dark:text-light0 dark:hover:bg-primary transition duration-150 ease-in-out rounded-md p-2"
                >
                  Edit
                </div>
                <div
                  onClick={() => {
                    onOpen();
                    toggleDropdown();
                  }}
                  className="cursor-pointer text-light0 dark:text-white dark:hover:bg-primary dark:hover:text-light0 transition duration-150 ease-in-out rounded-md p-2"
                >
                  Delete
                </div>
                <div
                  onClick={() => {
                    DeactiveHandler(() => {});
                    toggleDropdown();
                  }}
                  className="cursor-pointer text-light0 dark:text-white dark:hover:bg-primary dark:hover:text-light0 transition duration-150 ease-in-out rounded-md p-2"
                >
                  Deactivate
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isBottom && <span className="w-full h-0  border-light0 dark:border-dark1 block rounded-full "></span>}

      <DeleteModal DeleteHandler={DeleteHandler} isOpen={isOpen} onOpenChange={onOpenChange} Title={`Delete ${ItemObj.model}`} />
    </>
  );
};
