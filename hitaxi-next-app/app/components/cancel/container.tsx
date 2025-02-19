'use client';

import Cancelicon from '@/public/svg/driver/cancel.svg';

export default function Container() {
  return (
    <div className="flex flex-col items-center py-5 sm:py-10 h-full">
      <div className='bg-dark2 flex flex-col items-center justify-center p-5 w-3/5 py-20 pb-28 rounded-2xl  m-auto'>
        <Cancelicon />
        <div className=' text-primary  font-bold text-2xl py-5 pt-10'>Cancel</div>
        <div className=" text-center">Payment issue encountered. No charges applied. Please check details or contact support. Thank you!</div>
      </div>
    </div>
  );
}
