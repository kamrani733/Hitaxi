'use client';
import { useDisclosure } from '@nextui-org/react';
import DeleteModal from '../common/modal/delete-modal';
import React, { useEffect, useRef, useState } from 'react';
import { useDeleteVehicle } from '@/app/hooks/useDeleteVehicle';
import { useRouter } from 'next/navigation';

// Icons:
import MoreIcon from '@/public/svg/more-dot.svg';
import CarIcon from '@/public/svg/vehicle/car.svg';
import Down from '@/public/svg/vehicle/down.svg';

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
  const [showMoreRef, setShowMoreRef] = useState(false);
  const router = useRouter();

  const { mutate: deleteVehicle, isPending } = useDeleteVehicle();

  const toggleDropdown = () => {
    setIsDropOpen(!isDropOpen);
  };

  const DeleteHandler = (onClose: () => void) => {
    deleteVehicle(
      { VehicleId: ItemObj.id },
      {
        onSuccess: () => {
          onClose();
           onOpenChange();  
        },
      }
    );
  };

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

  const handleEdit = () => {
    router.push(
      `/profile/vehicle/add-new?plateNum=${ItemObj.plateNum}&model=${ItemObj.model}&vehicleType=${ItemObj.vehicleType}`
    );
  };

  const getStatusLabel = (status: number) => {
    switch (status) {
      case 0:
        return 'Active';
      case 1:
        return 'Repair';
      default:
        return 'Inactive';
    }
  };

  const getCarType = (status: number) => {
    switch (status) {
      case 0:
        return 'Sedan';
      case 1:
        return 'SUV';
      case 2:
        return 'Truck';
      case 3:
        return 'Van';
      default:
        return 'Other';
    }
  };

  return (
    <>
      <div className="rounded-2xl p-5 dark:bg-dark2">
        <div className="flex border-b-1 dark:border-dark3 items-center">
          <div className="flex flex-col w-full">
            <div className="flex gap-2 items-center">
              <CarIcon className="w-1/5" />
              <div className="flex justify-between w-4/5">
                <div>
                  <h3 className="text-[15px] font-[700]">{ItemObj.model}</h3>
                  <span className="text-dark10 text-sm">Type: {getCarType(ItemObj.vehicleType)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative inline-block text-left">
            <div className="flex gap-3">
              {ItemObj.confirmedStatus === 0 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-error justify-center hover:scale-105 transition-all">
                  InActive
                </div>
              )}
              {ItemObj.confirmedStatus === 2 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-primary justify-center hover:scale-105 transition-all">
                  Repair
                </div>
              )}
              {ItemObj.confirmedStatus === 1 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-success justify-center hover:scale-105 transition-all">
                  Active
                </div>
              )}

              <button
                className="flex items-center justify-center hover:scale-105 transition-all"
                onClick={toggleDropdown}
              >
                <span role="separator" className="text-[20px] mb-2">
                  <MoreIcon className="dark:fill-white fill-dark rotate-90" />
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
                {ItemObj.status === 2 && (
                  <div role="none">
                    <div
                      onClick={() => {
                        onOpen();
                        toggleDropdown();
                      }}
                      className="cursor-pointer text-light0 dark:text-white dark:hover:bg-error px-3 dark:hover:text-light0 rounded-md p-2"
                    >
                      Delete
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        {showMoreRef && (
          <>
            <div className="flex justify-between my-5">
              <div>
                Status:
                <span className="ml-1">{getStatusLabel(ItemObj.status)}</span>
              </div>
              <div>
                Plate: <span className="ml-1">{ItemObj.plateNum}</span>
              </div>
            </div>
            <div
              onClick={handleEdit}
              className="flex text-md h-10 mb-2 dark:text-dark1 w-full items-center font-bold p-2 bg-primary rounded-3xl justify-center hover:scale-105 transition-all cursor-pointer"
            >
              Edit
            </div>
          </>
        )}
        <div onClick={() => setShowMoreRef(!showMoreRef)} className="flex items-center justify-center">
          <Down className={`cursor-pointer mt-1 ${showMoreRef ? 'rotate-180' : ''}`} />
        </div>
      </div>
      {isBottom && <span className="w-full h-0 border-light0 dark:border-dark1 block rounded-full"></span>}
      <DeleteModal
        DeleteHandler={DeleteHandler}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        Title={`Delete ${ItemObj.model}`}
      />
    </>
  );
};
