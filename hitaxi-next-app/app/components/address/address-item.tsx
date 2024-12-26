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
          <DropdownMenu className="font-[IRANSans]" dir="rtl">
            <DropdownItem
              onClick={() => {
                // Prepare the address object
                const addressObj = {
                  title,
                  AddressId,
                  description,
                  lat,
                  lng,
                };

                // Navigate to the edit page and pass the address object as a query parameter
                router.push(
                  `/profile/address/edit-address?addressId=${AddressId}&address=${encodeURIComponent(JSON.stringify(addressObj))}`
                );
              }}
            >
              Edit
            </DropdownItem>
            <DropdownItem color="danger" onClick={onOpen}>
              delete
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
