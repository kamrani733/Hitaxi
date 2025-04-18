'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { CopyIcon } from '../svgs';
import { useTranslation } from 'react-i18next';

type Offer = {
  icon: string;
  title: string;
  description: string;
};

type SpecialOfferModalProps = {
  isOpen: boolean;
  onClose: () => void;
  offer: Offer | null; // Make offer nullable
};

export default function SpecialOfferModal({
  isOpen,
  onClose,
  offer,
}: SpecialOfferModalProps) {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isOpen || !offer) return null;

  return (
    <div className=" fixed  bg-dark1 bg-opacity-80 h-screen max-w-screen-sm flex justify-between flex-col-reverse z-50">
      <div className="bg-dark2 p-6 shadow-lg rounded-2xl h-5/6 w-full flex flex-col justify-between items-center">
        <div className="flex items-center mb-8 flex-col">
          <h3 className="text-lg font-bold">{isClient ? t('modals.specialOffer.title') : "Special Offers"}</h3>
          <hr className="w-full my-3 h-[1px] bg-gray-600" />
          <Image
            src={offer.icon}
            alt={`${offer.title} icon`}
            width={100}
            height={100}
            className="w-24 h-24"
          />
          <div className="flex flex-col text-center">
            <h3 className="text-md mb-2 font-bold">{offer.title}</h3>
            <p className="text-mds text-dark6">{offer.description}</p>
          </div>
          <button className="bg-light9 flex items-center space-x-4 mt-4 rounded-2xl bg-opacity-8 p-4">
            <h6 className=" text-light1 font-bold">GH637JHAK</h6>
            <CopyIcon className="w-6 h-6" />
          </button>
          <hr className="w-full my-4 h-[1px] bg-dark3" />

          <div className="text-left my-1">
            <h4 className="text-mds leading-[22.4px] mb-2 tracking-[0.2px] text-dark8">
              {isClient ? t('modals.specialOffer.termsConditions') : "Terms and Conditions:"}
            </h4>
            <p className="text-dark6 text-smx ml-2">
              1- Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut 2-
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>
          </div>
        </div>
        <button className="bg-primary text-sml text-dark1 font-bold p-3 rounded-full w-full">
          {isClient ? t('modals.specialOffer.usePromo') : "Use Promo"}
        </button>
      </div>
    </div>
  );
}
