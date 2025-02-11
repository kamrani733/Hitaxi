import { useDisclosure } from '@nextui-org/react';
import DeleteModal from '../common/modal/delete-modal';
import React, { useEffect, useRef, useState } from 'react';
import { useDeleteVehicle } from '@/app/hooks/useDeleteVehicle';
import { useRouter } from 'next/navigation';
import { ItemObjType } from '@/app/core/types/Vehicle.type';
import { getStatusLabel, getCarType } from '@/app/core/constants/status';
import MoreIcon from '@/public/svg/more-dot.svg';
import CabIcon from '@/public/svg/vehicle/cab.svg';
import Down from '@/public/svg/vehicle/down.svg';

export const ItemCard = ({
  isBottom,
  ItemObj,
  setVehicleData,
}: {
  ItemObj: ItemObjType;
  isBottom?: boolean;
  setVehicleData: React.Dispatch<React.SetStateAction<any[]>>;
}) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isDropOpen, setIsDropOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showMore, setShowMore] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { mutate: deleteVehicle } = useDeleteVehicle();
  const [maxHeight, setMaxHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
  }, [showMore]);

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

  const toggleDropdown = () => setIsDropOpen((prev) => !prev);

  const DeleteHandler = (onClose: () => void) => {
    deleteVehicle(
      { VehicleId: ItemObj.id },
      {
        onSuccess: () => {
          onClose();
          onOpenChange();
          setVehicleData((prev) => prev.filter((vehicle) => vehicle.id !== ItemObj.id));
        },
      }
    );
  };

  const handleEdit = () => {
    router.push(
      `/profile/vehicle/add-new?plateNum=${ItemObj.plateNum}&model=${ItemObj.model}&vehicleType=${ItemObj.vehicleType}&vehicleId=${ItemObj.id}`
    );
  };

  return (
    <>
      <div className="rounded-2xl p-5 dark:bg-dark2">
        <div className="flex border-b-1 dark:border-dark3 items-center">
          <div className="flex flex-col w-full">
            <div className="flex gap-2 items-center">
              <CabIcon className="w-1/5" />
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
                <MoreIcon className="dark:fill-white fill-dark rotate-90" />
              </button>
            </div>
            {isDropOpen && (
              <div
                className="origin-top-right z-50 absolute right-0 mt-2 w-fit text-center rounded-md shadow-lg dark:bg-dark1 bg-light0 ring-1 ring-dark ring-opacity-5 focus:outline-none"
                ref={dropdownRef}
              >
                {ItemObj.status === 2 && (
                  <div
                    onClick={() => {
                      onOpen();
                      toggleDropdown();
                    }}
                    className="cursor-pointer text-light0 dark:text-white dark:hover:bg-error px-3 dark:hover:text-light0 rounded-md p-2"
                  >
                    Delete
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        {showMore && (
          <div
            ref={contentRef}
            style={{
              maxHeight: showMore ? '85px' : `${maxHeight}px`,
            }}
            className="w-full overflow-hidden transition-all duration-500 ease-in-out mt-4"
          >
            <div className="flex justify-between">
              <div>
                Status: <span className="ml-1">{getStatusLabel(ItemObj.status)}</span>
              </div>
              <div>
                Plate: <span className="ml-1">{ItemObj.plateNum}</span>
              </div>
            </div>
            <div
              onClick={handleEdit}
              className="flex text-md mt-5 h-10 mb-2 dark:text-dark1 my-10 items-center font-bold p-2 bg-primary rounded-3xl justify-center hover:scale-105 transition-all cursor-pointer"
            >
              Edit
            </div>
          </div>
        )}
        <div onClick={() => setShowMore(!showMore)} className="flex items-center justify-center">
          <Down
            className={`cursor-pointer mt-1 transition-transform duration-300 ease-in-out ${showMore ? 'rotate-180' : ''}`}
          />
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
