'use client';

import { useState } from 'react';
import BackNav from '@/app/components/navbars/back-nav';
import { useRouter } from 'next/navigation';
import offers from '@/public/mock_data/offers.json';
import SpecialOfferItem from '@/app/components/items/special-offer-item';
import SpecialOfferModal from '@/app/components/modals/special-offer-modal';

type Offer = {
  icon: string;
  title: string;
  description: string;
};

export default function Container() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  const router = useRouter();

  const handleBack = () => {
    router.push('/home');
  };

  const handleOpenModal = (offer: Offer) => {
    setSelectedOffer(offer);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOffer(null);
  };

  return (
    <div className="max-w-screen-sm w-full flex flex-col gap-y-4 items-center">
      <BackNav headerName="Special Offers" onClick={handleBack} />
      <ul className="flex-grow overflow-auto flex flex-col gap-4 mt-16 p-4">
        {offers.map((offerGroup) => (
          <li key={offerGroup.id} onClick={() => handleOpenModal(offerGroup.offers)}>
            <div>
              <SpecialOfferItem offer={offerGroup.offers} />
            </div>
          </li>
        ))}
      </ul>

      <SpecialOfferModal isOpen={isModalOpen} onClose={handleCloseModal} offer={selectedOffer} />
    </div>
  );
}
