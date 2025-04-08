import { useDisclosure } from '@heroui/react';
import DeleteModal from '../../common/modal/delete-modal';
import React, { useEffect, useRef, useState } from 'react';
import { useDeleteVehicle } from '@/app/core/services/hooks/vehicle/useDeleteVehicle';
import { useRouter } from 'next/navigation';
import { ItemObjType } from '@/app/core/types/Vehicle.type';
import { getStatusLabel, getCarType } from '@/app/core/constants/status';
import MoreIcon from '@/public/svg/more-dot.svg';
import CabIcon from '@/public/svg/vehicle/cab.svg';
import Down from '@/public/svg/vehicle/down.svg';
import { useEditVehicle } from '@/app/core/services/hooks/vehicle/useEditVehicle';
import toast from 'react-hot-toast';
import { isValidUrl } from '@/app/config/validation';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { clearSelectedVehicle, setSelectedVehicle } from '@/app/lib/features/vehicleSlice';

interface ItemCardProps {
  ItemObj: ItemObjType;
  isBottom?: boolean;
  setVehicleData: React.Dispatch<React.SetStateAction<ItemObjType[]>>;
  vehicleData: ItemObjType[];
}

export const ItemCard = ({ isBottom, ItemObj, setVehicleData, vehicleData }: ItemCardProps) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isDropOpen, setIsDropOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showMore, setShowMore] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { mutate: deleteVehicle } = useDeleteVehicle();
  const { mutate: updateVehicleStatus } = useEditVehicle();
  const [maxHeight, setMaxHeight] = useState<number>(0);
  const dispatch = useDispatch();

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
  }, [showMore]);

  // more action mini modal cloasing :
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

  useEffect(() => {
    dispatch(clearSelectedVehicle());
  }, [dispatch]);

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
    dispatch(setSelectedVehicle(ItemObj.vehicleImgUrl ? ItemObj : { ...ItemObj, vehicleImgUrl: ' ' }));
    router.push('/profile/vehicle/add-new');
  };

  const handleStatusChange = (newStatus: number) => {
    if (newStatus === 0) {
      const activeVehicleExists = vehicleData.some((vehicle) => vehicle.id !== ItemObj.id && vehicle.status === 0);
      if (activeVehicleExists) {
        toast.error('You already have an active vehicle!');
        toggleDropdown();
        return;
      }
    }
    console.log(newStatus);
    updateVehicleStatus(
      {
        vehicleObj: {
          plateNum: '', // You may update these fields if needed
          model: '',
          vehicleType: ItemObj.vehicleType,
          status: newStatus,
        },
        vehicleId: ItemObj.id,
      },
      {
        onSuccess: () => {
          // Update local state to reflect the status change immediately.
          setVehicleData((prev) =>
            prev.map((vehicle) => (vehicle.id === ItemObj.id ? { ...vehicle, status: newStatus } : vehicle))
          );
        },
      }
    );
    toggleDropdown();
  };

  return (
    <>
      <div className="rounded-2xl p-5 dark:bg-dark2 shadow-customLight dark:shadow-none">
        <div className="flex border-b-1 dark:border-dark3 items-center">
          <div className="flex flex-col w-full">
            <div className="flex gap-2 items-center">
              {ItemObj.vehicleImgUrl && isValidUrl(ItemObj.vehicleImgUrl) ? (
                <Image
                  className="rounded-full mb-2 min-w-[70px] min-h-[70px] max-w-[70px] max-h-[70px] object-cover"
                  src={ItemObj.vehicleImgUrl}
                  alt="your profile image"
                  quality={80}
                  width={120}
                  height={120}
                />
              ) : (
                <CabIcon className="min-w-1/5 " />
              )}
              <div className="flex justify-between w-4/5">
                <div>
                  <h3 className="text-[15px] font-[700]">{ItemObj.model}</h3>
                  <span className="dark:text-dark10 text-black text-sm">Type: {getCarType(ItemObj.vehicleType)}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="relative inline-block text-left">
            <div className="flex gap-3">
              {ItemObj.status === 0 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-success justify-center hover:scale-105 transition-all">
                  Active
                </div>
              )}
              {ItemObj.status === 1 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-primary justify-center hover:scale-105 transition-all">
                  Repair
                </div>
              )}
              {ItemObj.status === 2 && (
                <div className="flex items-center text-xs font-bold rounded-md h-7 px-2 bg-error justify-center hover:scale-105 transition-all">
                  Inactive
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
                {/* For Inactive vehicles, show option to activate */}
                {ItemObj.status === 2 && (
                  <>
                    <div
                      onClick={() => {
                        DeleteHandler(() => {});
                        toggleDropdown();
                      }}
                      className="cursor-pointer text-light0 dark:text-white dark:hover:bg-error px-3 dark:hover:text-light0 rounded-md p-2"
                    >
                      Delete
                    </div>
                    <div
                      onClick={() => handleStatusChange(0)}
                      className="cursor-pointer text-light0 dark:text-white dark:hover:bg-error px-3 dark:hover:text-light0 rounded-md p-2"
                    >
                      Active
                    </div>
                  </>
                )}
                {/* For Active vehicles, show option to mark as Inactive */}
                {ItemObj.status === 0 && (
                  <div
                    onClick={() => handleStatusChange(2)}
                    className="cursor-pointer text-light0 dark:text-white dark:hover:bg-error px-3 dark:hover:text-light0 rounded-md p-2"
                  >
                    Inactive
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div
          ref={contentRef}
          style={{ maxHeight: showMore ? `${maxHeight}px` : '0px' }}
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
            className="flex text-md mt-5 h-10 mb-2 dark:text-dark1 my-10 items-center font-bold p-2 bg-primary rounded-3xl justify-center cursor-pointer"
          >
            Edit
          </div>
        </div>
        <div onClick={() => setShowMore(!showMore)} className="flex items-center justify-center">
          <Down
            className={`dark:stroke-white stroke-black cursor-pointer mt-1 transition-transform duration-300 ease-in-out ${
              showMore ? 'rotate-180' : ''
            }`}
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
