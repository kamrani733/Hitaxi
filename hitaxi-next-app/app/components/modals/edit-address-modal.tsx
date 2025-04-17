import { useEffect, useState } from 'react';
import CustomBT from '../common/Button/Custom-BT';
import SwipeDownDrawer from './swipe-down-drawer';
import { Address } from '@/app/core/types/Address.type';
import { useEditAddress } from '@/app/core/services/hooks/address/useEditAddress';
import { useTranslation } from 'react-i18next';

export default function EditAddressModal({
  openMobileModal,
  setOpenMobileModal,
  AddressObj,
  AddressId,
}: {
  openMobileModal: boolean;
  setOpenMobileModal: (input: boolean) => void;
  AddressObj: Address | undefined;
  AddressId: string | undefined;
}) {
  const [addressName, setAddressName] = useState<string>('title');
  const [addressDetail, setAddressDetail] = useState<string>('description');
  const { mutate } = useEditAddress();
  const { t } = useTranslation('profile');
  
  useEffect(() => {
    if (AddressObj) {
      setAddressName(AddressObj.name);
      setAddressDetail(AddressObj.description);
    }
  }, [AddressObj]);

  const finishAddAddress = () => {
    if (AddressObj && AddressId) {
      mutate({
        AddressId, // Make sure AddressId is included if it's available
        AddressObj: {
          id: AddressObj.id,
          name: addressName,
          description: addressDetail,
          lat: AddressObj.lat,
          lng: AddressObj.lng,
        },
      });
    } else {
      console.error('Address or AddressId is missing!');
    }
  };

  return (
    <SwipeDownDrawer open={openMobileModal} setOpen={setOpenMobileModal} type="AddAddress" height={600}>
      <div className="max-h-[350px] overflow-y-scroll overflow-x-hidden scrollbar-hide">
        <div className="w-full h-fit rounded-[16px] flex flex-col items-center gap-1">
          <h1 className="dark:text-white text-[24px] font-[600]">{t('Edit Address')}</h1>
          <span className="w-[80%] h-0 my-2 border dark:border-dark3 border-gray-200 block rounded-full"></span>

          <div className="w-full max-w-[600px]">
            <div className="w-full">
              <h1 className="text-[18px] ml-1 min-h-[30px]">{t('Address Title')}</h1>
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
              <h1 className="text-[18px] ml-1 min-h-[40px]">{t('Address Description')}</h1>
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

          <CustomBT title={t('Save Address')} className="mt-0 mb-0 max-w-[600px]" onclick={finishAddAddress} />
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
