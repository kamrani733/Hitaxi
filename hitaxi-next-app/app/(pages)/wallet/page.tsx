'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';
import TransactionData from '@/app/config/mock/walle-history.json';
import TransactionItem from '@/app/components/items/transaction-item';
import CreditCardData from '@/app/config/mock/credit-card-data.json';
import SideNav from '@/app/components/navbars/side-nav';

export default function Wallet(): JSX.Element {
  const router = useRouter();
  const [activeCard, setActiveCard] = useState(CreditCardData[0]);

  useEffect(() => {
    const storedCard = localStorage.getItem('activeCard');
    if (storedCard) {
      setActiveCard(JSON.parse(storedCard));
    } else {
      localStorage.setItem('activeCard', JSON.stringify(CreditCardData[0]));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('activeCard', JSON.stringify(activeCard));
  }, [activeCard]);
  return (
    <div className="w-full flex flex-col dark:bg-dark1 mb-16">
      <div className="relative p-6 w-full flex flex-col">
        <Navbar title="Wallet" hasChildNode={false} searchEnable={true} moreOptionEnable={true} />

        <div className="flex justify-center my-5">
          <div className="relative flex">
            <Image
              alt="topupbutton"
              src={'/svg/wallet/wallet-bg.svg'}
              width={450}
              height={150}
              layout="responsive"
              className="bg-gradient-to-r from-[#FEBB1B] to-[#FFC740] rounded-3xl"
            />

            <div className="absolute z-10 top-5 left-5 md:top-7 md:left-7">
              <p className="text-white text-2xl font-bold">{activeCard.cardholderName}</p>
              <p className="text-white text-sm mt-2">{activeCard.cardNumber}</p>
            </div>

            <div className="absolute z-10 bottom-5 left-5 md:bottom-7 md:left-7">
              <p className="text-white text-sm font-urbanist">Your Balance</p>
              <p className="text-white text-5xl mt-1 md:text-[48px] font-bold font-urbanist">${activeCard.balance}</p>
            </div>

            <button
              className="absolute z-10 flex-grow bottom-5 right-5 md:bottom-7 md:right-7"
              onClick={() => {
                router.push('wallet/amount');
              }}
            >
              <div className="w-24 h-auto md:w-26">
                <Image alt="topupbutton" src={'/img/topupicon.png'} width={135} height={45} className="w-full h-auto" />
              </div>
            </button>
          </div>
        </div>

        <div className="flex flex-row justify-between h-full dark:bg-dark1 items-center">
          <span className="font-bold mb-1">Transaction History</span>
          <span
            className="font-semibold text-secondary cursor-pointer"
            onClick={() => {
              router.push('wallet/history');
            }}
          >
            See All
          </span>
        </div>

        {TransactionData.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            name={transaction.name}
            avatarUrl={transaction.avatarUrl}
            date={transaction.date}
            time={transaction.time}
            type={transaction.type}
            amount={transaction.amount}
          />
        ))}
      </div>

      <div className="max-w-screen-sm">
        <SideNav />
      </div>
    </div>
  );
}
