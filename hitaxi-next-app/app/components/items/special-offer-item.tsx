'use client';
import Image from 'next/image';

type Offer = {
  icon: string;
  title: string;
  description: string;
};

type NotificationProp = {
  offer: Offer; // Correctly name the prop as offer
};

export default function SpecialOfferItem({ offer }: NotificationProp) {
  return (
    <div className=" max-w-screen-sm w-full notification-item rounded-lg flex items-center dark:bg-dark2 p-4 pl-3">
      <Image
        src={offer.icon}
        alt={`${offer.title} icon`}
        width={50}
        height={50}
        className="w-12 h-12 mr-3"
      />
      <div>
        <h3 className="text-sm mb-1">{offer.title}</h3>
        <p className="text-sml text-dark6">{offer.description}</p>
      </div>
    </div>
  );
}
