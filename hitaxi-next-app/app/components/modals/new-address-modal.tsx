import { useState } from 'react';
import CustomBT from '../common/Button/Custom-BT';
import SwipeDownDrawer from './swipe-down-drawer';
import { useRouter } from 'next/navigation';

export default function NewAddressModal({
  openMobileModal,
  setOpenMobileModal,
}: {
  openMobileModal: boolean;
  setOpenMobileModal: (input: boolean) => void;
}) {
  const [addressName, setAddressName] = useState<string>('Apartment');
  const [addressDetail, setAddressDetail] = useState<string>(
    '931 Indian Summer Drive Taylor, MI 48180'
  );
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false); // State for confirmation message
  const router = useRouter();

  const finishAddAddress = () => {
    setShowConfirmation(true); // Show confirmation message
    setTimeout(() => {
      router.back(); // Redirect after 2 seconds
    }, 2000);
  };

  return (
    <SwipeDownDrawer
      open={openMobileModal}
      setOpen={setOpenMobileModal}
      type="AddAddress"
      height={600}
    >
      <div className="max-h-[350px] overflow-y-scroll overflow-x-hidden scrollbar-hide">
        <div className="w-full h-fit rounded-[16px] flex flex-col items-center gap-1">
          <h1 className="dark:text-white text-[24px] font-[600]">
            Address Details
          </h1>
          <span className="w-[80%] h-0 my-2 border dark:border-dark3 border-gray-200 block rounded-full"></span>

          <div className="w-full max-w-[600px]">
            <div className="w-full">
              <h1 className="text-[18px] ml-1 min-h-[30px]">Name Address</h1>
              <div className="w-full h-[56px] dark:bg-dark2 bg-light11 rounded-[12px] px-[20px] py-[18px]">
                <input
                  className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
                  type="text"
                  value={addressName}
                  onChange={(e) => {
                    setAddressName(e.target.value);
                  }}
                />
              </div>
            </div>

            <div className="w-full mt-[12px]">
              <h1 className="text-[18px] ml-1 min-h-[40px]">Address Details</h1>
              <div className="w-full h-[56px] dark:bg-dark2 bg-light11 rounded-[12px] px-[20px] py-[18px]">
                <input
                  className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
                  type="text"
                  value={addressDetail}
                  onChange={(e) => {
                    setAddressDetail(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>

          {showConfirmation && (
            <div className="text-center text-green-500 font-semibold mt-4">
              Your address has been added successfully!
            </div>
          )}

          <CustomBT
            title="Add Address"
            className="mt-0 mb-0 max-w-[600px]"
            onclick={finishAddAddress}
          />
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
