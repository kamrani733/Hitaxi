import React from 'react';

// Icons
import LocationIcon from '@/public/svg/address/location-icon.svg';
import EditIcon from '@/public/svg/address/edit.svg';
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  useDisclosure,
} from '@nextui-org/react';
import DeleteModal from './delete-modal';
import { useRouter } from 'next/navigation';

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
  const router = useRouter();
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

        <Dropdown>
          <DropdownTrigger>
            <Button
              isIconOnly
              radius="full"
              size="sm"
              variant="light"
              className="flex items-center justify-center"
            >
              <span role="separator" className="text-[20px] mb-2">
                ...
              </span>
            </Button>
          </DropdownTrigger>
          <DropdownMenu
            className="bg-white shadow-lg rounded-lg w-24 font-medium border border-gray-200 dark:bg-dark1 p-1 transition-transform ease-in-out duration- text-left"
            dir="rtl"
          >
            <DropdownItem className="text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-700 transition duration-150 ease-in-out rounded-md p-2">
              <div
                className="w-full h-full"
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
                    `/profile/address/edit-address?addressId=${AddressId}&address=${encodeURIComponent(JSON.stringify(addressObj))}`
                  );
                }}
              >
                Edit
              </div>
            </DropdownItem>
            <DropdownItem
              color="danger"
              className="text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-700 transition duration-150 ease-in-out rounded-md p-2"
            >
              <div className="w-full h-full" onClick={onOpen}>
                Delete
              </div>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      {isBottom ? (
        <span className="w-full h-0 border border-[#EEEEEE]  dark:border-[#35383F] block rounded-full"></span>
      ) : null}

      <DeleteModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        Id={AddressId}
        Title={title}
      />
    </>
  );
};
