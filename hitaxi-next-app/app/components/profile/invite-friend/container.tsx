'use client';

import FriendItem from '@/app/components/items/friend-item';
import Navbar from '@/app/components/layout/navbar';
import { useTranslation } from 'react-i18next';

//data:
import Friends from '@/app/config/mock/friends.json';

export default function FriendsContainer() {
  const { t } = useTranslation('profile');

  return (
    <div className="mb-[50px]">
      <Navbar title={t('Friends')} titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[24px] mt-[24px]">
        {Friends.map((item) => (
          <FriendItem
            name={item.name}
            phoneNumber={item.phoneNumber}
            id={item.id}
            img={item.img}
            isInvited={item.isInvited}
            key={item.id}
          />
        ))}
      </div>
    </div>
  );
}
