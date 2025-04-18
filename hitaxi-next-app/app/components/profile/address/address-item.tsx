'use client';

// Icons
import LocationIcon from '@/public/svg/address/location-icon.svg';
import { useDisclosure } from '@heroui/react';
import DeleteModal from '../../common/modal/delete-modal';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { useDeleteAddress } from '@/app/core/services/hooks/address/useDeleteAddress';
import { useTranslation } from 'react-i18next';

export const AddressItem = ({
  title,
  AddressId,
  description,
  isBottom,
  lat,
  lng,
}: {
  title: string;
  AddressId: string;
  description: string;
  isBottom?: boolean;
  lat?: string;
  lng?: string;
}) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isDropOpen, setIsDropOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { t } = useTranslation('profile');
  
  const toggleDropdown = () => {
    setIsDropOpen(!isDropOpen);
  };

  const { mutate, isPending } = useDeleteAddress();
  function DeleteHandler(onClose: () => void) {
    mutate({ AddressId: AddressId });
    isPending === false && onClose();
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
      <div className="flex items-center justify-between">
        <div className="flex gap-[24px] items-center cursor-default">
          <LocationIcon className="absolute " />
          <div className="flex flex-col gap-[6px] ml-[70px]">
            <h3 className="text-[18px] font-[700]">{title}</h3>
            <span className=" dark:text-[#E0E0E0] text-[#616161] text-[14px] font-[500]">{description}</span>
          </div>
        </div>

        <div className="relative inline-block text-left">
          <div ref={dropdownRef}>
            <button
              className="flex items-center justify-center hover:scale-105 transition-all mt-5"
              onClick={toggleDropdown}
            >
              <span role="separator" className="text-[20px] mb-2">
                ...
              </span>
            </button>
          </div>

          {isDropOpen && (
            <div
              className="origin-top-right absolute right-0 mt-2 w-fit text-center rounded-md shadow-lg dark:bg-dark1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="menu-button"
              ref={dropdownRef}
            >
              <div className="py-1" role="none">
                <div
                  onClick={() => {
                    const addressObj = {
                      title,
                      AddressId,
                      description,
                      lat,
                      lng,
                    };
                    // Navigate to the edit page
                    router.push(
                      `/profile/address/edit-address?addressId=${AddressId}&address=${encodeURIComponent(
                        JSON.stringify(addressObj)
                      )}`
                    );
                  }}
                  className="cursor-pointer text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:text-white dark:hover:bg-blue-500 transition duration-150 ease-in-out rounded-md p-2"
                >
                  {t('Edit')}
                </div>
                <div
                  onClick={() => {
                    onOpen();
                    toggleDropdown();
                  }}
                  className="cursor-pointer text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white transition duration-150 ease-in-out rounded-md p-2"
                >
                  {t('Delete')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isBottom ? (
        <span className="w-full h-0 border border-[#EEEEEE]  dark:border-[#35383F] block rounded-full"></span>
      ) : null}

      <DeleteModal DeleteHandler={DeleteHandler} isOpen={isOpen} onOpenChange={onOpenChange} Title={title} />
    </>
  );
};
