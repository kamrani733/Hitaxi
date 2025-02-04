// components/WalletItem.js
import Image from 'next/image';
import WalletIcon from '@/public/svg/black-wallet-icon.svg';
import { useRouter } from 'next/navigation';

type Props = {
  name: string;
  avatarUrl: string;
  date?: string;
  time?: string;
  amount?: number;
  type?: string;
};

export default function WalletItem({
  name,
  date,
  time,
  amount,
  type,
  avatarUrl,
}: Props): JSX.Element {
  const router = useRouter();

  return (
    <button
      className="flex items-center justify-between w-full py-4 px-6 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg transition-colors duration-200"
      onClick={() => {
        router.push('./wallet/e-receipt');
      }}
    >
      <div className="flex items-center space-x-4">
        {type === 'taxi' ? (
          <Image
            src={avatarUrl}
            alt={name}
            width={50}
            height={50}
            className="rounded-full"
          />
        ) : (
          <div className="flex outline outline-offset-0 outline-8 mx-1 outline-[#ffc64050] bg-yellow-400 dark:bg-yellow-500 rounded-full w-10 h-10 justify-center items-center">
            <WalletIcon className="text-black dark:text-gray-900" />
          </div>
        )}
        <div className="flex flex-col">
          <div className="font-bold text-left text-gray-900 dark:text-gray-100">
            {name}
          </div>
          <div className="inline-block text-gray-500 dark:text-gray-400 text-left">
            {date} | {time}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <div
          className={`font-semibold ${
            type === 'topup' ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-gray-100'
          }`}
        >
          {type === 'topup' ? '+' : '-'}${amount}
        </div>
        <div className="inline-block align-middle">
          <span className="mr-2 inline-block text-gray-500 dark:text-gray-400">
            {type}
          </span>
          {type === 'taxi' && (
            <Image
              src="/svg/up-square-icon-red.svg"
              alt="Call Icon"
              width={16}
              height={16}
              className="stroke-yellow-400 inline-block"
            />
          )}
          {type === 'topup' && (
            <Image
              src="/svg/down-square-icon.svg"
              alt="Call Icon"
              width={16}
              height={16}
              className="stroke-yellow-400 inline-block"
            />
          )}
        </div>
      </div>
    </button>
  );
}