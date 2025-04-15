import Image from 'next/image';
import CopyIcon from '@/public/svg/copy-yellow-icon.svg';
import { DriverProfile } from '@/app/core/types/Driver.type';
import { isValidUrl } from '@/app/config/validation';
import toast from 'react-hot-toast';
import AvatarImg from '../../common/avatar-img';

export default function TopSection({ data }: { data: DriverProfile | undefined }) {
  const copyNumber = () => {
    if (data?.phoneNumber) {
      navigator.clipboard
        .writeText(data?.phoneNumber)
        .then(() => toast.success('copied !', { style: { fontWeight: 'bold' } }));
    }
  };

  return (
    <div className="flex flex-col gap-[20px] mt-[24px] justify-center items-center">
      {data?.profileImageUrl && isValidUrl(data?.profileImageUrl) ? (
        <AvatarImg src={data?.profileImageUrl} width={120} height={120} />
      ) : (
        <div className="rounded-full bg-gray-300 h-20 w-20 flex items-center justify-center"></div>
      )}

      <h1 className="text-[24px] font-[700]">{data?.userName}</h1>
      <div className="flex gap-2 items-center">
        <span className="text-[18px]">{data?.phoneNumber}</span>
        <CopyIcon className="cursor-pointer hover:scale-110 transition-all" onClick={copyNumber} />
      </div>
    </div>
  );
}
