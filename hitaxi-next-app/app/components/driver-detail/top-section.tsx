import Image from 'next/image';
import CopyIcon from '@/public/svg/copy-yellow-icon.svg';

export default function TopSection() {
  return (
    <div className="flex flex-col gap-[20px] mt-[24px] justify-center items-center">
      <Image
        src="/img/friends/01.png"
        width={120}
        height={120}
        className="rounded-full"
        alt=""
      />
      <h1 className="text-[24px] font-[700]">Daniel Austin</h1>
      <div className="flex gap-2 items-center">
        <span className="text-[18px]">+1-202-555-0161</span>
        <CopyIcon className="cursor-pointer" />
      </div>
    </div>
  );
}
