import SwipeDownDrawer from '../../modals/swipe-down-drawer';
import { useTranslation } from 'react-i18next';

export default function LogoutModal({
  openMobileModal,
  setOpenMobileModal,
  handleLogout,
}: {
  openMobileModal: boolean;
  setOpenMobileModal: (input: boolean) => void;
  handleLogout: () => void;
}) {
  const { t } = useTranslation('home');
  
  return (
    <SwipeDownDrawer
      open={openMobileModal}
      setOpen={setOpenMobileModal}
      height={600}
    >
      <div className="max-h-[650px] overflow-y-scroll overflow-x-hidden scrollbar-hide">
        <div className="w-full h-fit mb-[58px] rounded-[16px] flex flex-col items-center gap-[24px]">
          <h1 className="text-error text-[24px] font-[700]">{t('Logout')}</h1>
          <span className="w-full h-0 border dark:border-dark3 border-gray-200 block rounded-full"></span>
          <h2 className="dark:text-white text-gray-800 text-[20px] font-[700] text-center">
            {t('Are you sure you want to log out?')}
          </h2>
          <div className="flex gap-[12px] justify-center w-full max-w-[380px]">
            {
              <button
                className="dark:bg-dark3 bg-primary100 h-[58px] w-1/2 rounded-[100px] dark:text-white text-dark3"
                onClick={() => {
                  setOpenMobileModal(!openMobileModal);
                }}
              >
                {t('Cancel')}
              </button>
            }
            <button
              onClick={handleLogout}
              className="bg-primary h-[58px] w-1/2 rounded-[100px] text-dark3"
            >
              {t('Yes, Logout')}
            </button>
          </div>
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
