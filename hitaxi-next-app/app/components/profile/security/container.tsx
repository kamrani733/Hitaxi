'use client';

import Navbar from '@/app/components/layout/navbar';
import NotificationToggle from '@/app/components/profile/notification-toggle';
import { useVerifyEmail, useIsEmailVerified } from '@/app/core/services/hooks/auth/useEmailVerification';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import MorePath from '@/public/svg/security/more-path.svg';

export default function Page() {
  const { User: user } = useGetUser();
  const { data: isVerified, isLoading: isVerifying } = useIsEmailVerified(user?.email);
  const { mutate: verifyEmail, isPending } = useVerifyEmail();

  const handleVerifyEmail = () => {
    if (!user?.email) return;

    verifyEmail({ email: user.email });
  };

  return (
    <div>
      <Navbar title="Security" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-9 mt-6 text-gray-800 dark:text-white">
        {['Remember me', 'Face ID', 'Biometric ID'].map((item, index) => (
          <ToggleRow key={index} title={item} initialState={index !== 1} />
        ))}
        <ClickableRow title="Google Authenticator" />

        {/* <AuthBT title="Change PIN" /> */}
        <AuthBT title="Change Password" />

        <AuthBT
          title={isVerified?.emailVerified ? 'Email is Verified' : 'Verify Email'}
          onclick={!isVerified?.emailVerified && !isPending ? handleVerifyEmail : undefined}
          isVerified={isVerified?.emailVerified}
          isLoading={isPending}
        />
      </div>
    </div>
  );
}

const ToggleRow = ({ title, initialState }: { title: string; initialState: boolean }) => (
  <div className="h-6 w-full flex items-center justify-between">
    <h1 className="text-lg cursor-default">{title}</h1>
    <NotificationToggle initialState={initialState} />
  </div>
);

const ClickableRow = ({ title }: { title: string }) => (
  <div className="h-6 w-full flex items-center justify-between hover:scale-105 transition-all cursor-pointer">
    <h1 className="text-lg">{title}</h1>
    <MorePath />
  </div>
);

const AuthBT = ({
  title,
  onclick,
  isVerified = false,
  isLoading = false,
}: {
  title: string;
  onclick?: () => void;
  isVerified?: boolean;
  isLoading?: boolean;
}) => (
  <button
    onClick={onclick}
    disabled={isVerified || isLoading}
    className={`h-14 w-full rounded-full transition-all text-white
      ${isVerified ? 'bg-green-500 cursor-not-allowed' : 'bg-light10 dark:bg-dark3 hover:bg-gray-600'}
      ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    {isLoading ? 'Processing...' : title}
  </button>
);
