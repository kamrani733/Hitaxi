import Navbar from '@/app/components/layout/navbar';
import NotificationToggle from '@/app/components/profile/NotificationToggle';

export default function page() {
  return (
    <div>
      <Navbar title="Security" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[36px] mt-[24px] text-gray-800 dark:text-white">
        <div className="h-[25px] w-full flex items-center justify-between">
          <h1 className="text-[18px] cursor-default">Remember me</h1>
          <NotificationToggle initialState={true} />
        </div>
        <div className="h-[25px] w-full flex items-center justify-between">
          <h1 className="text-[18px] cursor-default">Face ID</h1>
          <NotificationToggle initialState={false} />
        </div>
        <div className="h-[25px] w-full flex items-center justify-between">
          <h1 className="text-[18px] cursor-default">Biometric ID</h1>
          <NotificationToggle initialState={true} />
        </div>
        <div className="h-[25px] w-full flex items-center justify-between hover:scale-[1.01] transition-all cursor-pointer">
          <h1 className="text-[18px]">Google Authenticator</h1>
          <svg
            width="20"
            height="21"
            viewBox="0 0 20 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.08398 4.66634L12.9173 10.4997L7.08398 16.333"
              stroke="#FEBB1B"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <AuthBT title="Change PIN" />
        <AuthBT title="Change Password" />
      </div>
    </div>
  );
}

const AuthBT = ({
  title,
  onclick,
}: {
  title: string;
  onclick?: () => void;
}) => {
  return (
    <button
      onClick={onclick}
      className="h-[58px] w-full dark:bg-dark3 bg-light10 dark:text-white text-dark3 rounded-[100px] hover:scale-[1.01] transition-all"
    >
      {title}
    </button>
  );
};
