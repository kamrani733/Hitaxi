import Image from 'next/image';
import CopyIcon from '@/public/svg/copy-yellow-icon.svg';
import DriverData from '@/app/config/mock/driver.json';
import { DriverProfile } from '@/app/core/types/Driver.type';
const Data = DriverData[0];

export default function TopSection({ data }: { data: DriverProfile | undefined }) {
  return (
    <div className="flex flex-col gap-[20px] mt-[24px] justify-center items-center">
      <Image src={Data.img} width={120} height={120} className="rounded-full" alt="" />
      <h1 className="text-[24px] font-[700]">{Data.name}</h1>
      <div className="flex gap-2 items-center">
        <span className="text-[18px]">{Data.phoneNumber}</span>
        <CopyIcon className="cursor-pointer" />
      </div>
    </div>
  );
}
