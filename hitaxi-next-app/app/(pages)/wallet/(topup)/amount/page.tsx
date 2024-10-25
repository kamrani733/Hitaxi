'use client';

import Navbar from '@/app/components/layout/navbar';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function TopUpWallet(): JSX.Element {
  const router = useRouter();
  const [topupAmount, setTopupAmount] = useState<number>(120);

  const rightAddNumber = (arg: number): void => {
    setTopupAmount(topupAmount * 10 + arg);
  };

  const leftDeleteNumber = (): void => {
    let amount = Math.floor(topupAmount / 10);
    setTopupAmount(amount);
  };

  return (
    <div>
    <div className="relative p-4 w-full flex flex-col flex-grow mb-2">
      <Navbar
        title="Top Up E-Wallet"
        hasChildNode={true}
        searchEnable={true}
        moreOptionEnable={true}
      />
      <div className="flex justify-center mt-2">Enter the amount of top up</div>
      <div className="flex mt-[1.25rem] mb-4 font-bold items-center justify-center text-4xl p-5 border-2 border-yellow-500 rounded-2xl">
        ${topupAmount}
      </div>

      <div className="flex flex-col flex-auto space-y-[1.2rem]">
        <div className="flex flex-row items-center space-x-3">
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(10)}
          >
            10
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(20)}
          >
            20
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(50)}
          >
            50
          </button>
        </div>
        <div className="flex flex-row items-center space-x-3">
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(100)}
          >
            100
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(200)}
          >
            200
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(250)}
          >
            250
          </button>
        </div>
        <div className="flex flex-row items-center space-x-3">
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(500)}
          >
            500
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(750)}
          >
            750
          </button>
          <button
            className="basis-1/3 border-2 border-yellow-500 rounded-3xl p-2 hover:bg-gray-700"
            onClick={(): void => setTopupAmount(1000)}
          >
            1,000
          </button>
        </div>
      </div>

      <button
        className="primary-btn my-6"
        onClick={() => router.push('./method')}
      >
        Continue
      </button>

      <div className="flex flex-col bg-gray-800 rounded-2xl mb-5">
        <div className="flex flex-row items-center">
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl rounded-tl-2xl"
            onClick={(): void => rightAddNumber(1)}
          >
            1
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(2)}
          >
            2
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl rounded-tr-2xl"
            onClick={(): void => rightAddNumber(3)}
          >
            3
          </button>
        </div>
        <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(4)}
          >
            4
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(5)}
          >
            5
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(6)}
          >
            6
          </button>
        </div>
        <div className="flex flex-row items-center">
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(7)}
          >
            7
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(8)}
          >
            8
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(9)}
          >
            9
          </button>
        </div>
        <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
          <button className="basis-1/3 p-4 hover:bg-gray-700 text-xl">*</button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
            onClick={(): void => rightAddNumber(0)}
          >
            0
          </button>
          <button
            className="basis-1/3 p-4 hover:bg-gray-700 text-xl flex justify-center items-center rounded-br-2xl"
            onClick={(): void => leftDeleteNumber()}
          >
            <svg
              width="29"
              height="28"
              viewBox="0 0 29 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            />
              <path
                d="M28.4875 14C28.4875 6.57969 22.1847 0.276857 14.7644 0.276857C7.34415 0.276857 1.04131 6.57969 1.04131 14C1.04131 21.4203 7.34415 27.7231 14.7644 27.7231C22.1847 27.7231 28.4875 21.4203 28.4875 14ZM19.2064 18.3531L16.1712 15.318L19.2064 12.2828C19.4651 12.0242 19.4651 11.5861 19.2064 11.3274C18.9478 11.0688 18.5097 11.0688 18.2511 11.3274L15.2159 14.3626L12.1807 11.3274C11.9221 11.0688 11.484 11.0688 11.2254 11.3274C10.9667 11.5861 10.9667 12.0242 11.2254 12.2828L14.2606 15.318L11.2254 18.3531C10.9667 18.6117 10.9667 19.0498 11.2254 19.3085C11.484 19.5671 11.9221 19.5671 12.1807 19.3085L15.2159 16.2734L18.2511 19.3085C18.5097 19.5671 18.9478 19.5671 19.2064 19.3085C19.4651 19.0498 19.4651 18.6117 19.2064 18.3531Z"
                fill="white"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
