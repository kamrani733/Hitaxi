'use client';
import React from 'react';
import Image from 'next/image';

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
  if (!isOpen || !offer) return null;

  return (
    <div className="fixed inset-0 bg-dark2 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-dark3 p-6 rounded shadow-lg max-w-sm w-full">
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            &times;
          </button>
        </div>
        <div className="flex items-center mb-4">
          <Image
            src={offer.icon}
            alt={`${offer.title} icon`}
            width={50}
            height={50}
            className="w-12 h-12 mr-3"
          />
          <div>
            <h3 className="text-lg font-bold">{offer.title}</h3>
            <p className="text-sm text-gray-600">{offer.description}</p>
          </div>
        </div>
        <button className="bg-yellow-500 text-white p-2 rounded">
          Use Promo
        </button>
      </div>
    </div>
  );
}
