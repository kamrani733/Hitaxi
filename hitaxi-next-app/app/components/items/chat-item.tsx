import { isValidUrl } from '@/app/config/validation';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  name: string;
  message?: string;
  avatarUrl: string;
  unreadCount?: number;
  lastMessageTime?: string;
};

export default function ChatItem({ name, message, avatarUrl, unreadCount, lastMessageTime }: Props): JSX.Element {
  const [imageError, setImageError] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const showInitials = !isValidUrl(avatarUrl) || imageError;

  return (
    <button className="flex items-center justify-between w-full p-4 cursor-pointer focus:outline-none ">
      <div className="flex items-center space-x-4">
        {!showInitials && (
          <Image 
            src={avatarUrl} 
            alt={name} 
            width={50} 
            height={50} 
            className="rounded-full object-cover"
            onError={() => setImageError(true)}
          />
        )}
        <div className={`bg-gray-200 rounded-full min-w-[50px] min-h-[50px] flex items-center justify-center text-gray-600 font-semibold ${!showInitials ? 'hidden' : ''}`}>
          {getInitials(name)}
        </div>

        <div className="flex flex-col">
          <div className="font-bold text-left">{name}</div>
          <div className="inline-block text-gray-400 text-left">{message}</div>
        </div>
      </div>
      <div className="flex flex-col items-end">
        {/* Call type icon */}
        <div
          className={
            unreadCount !== 0
              ? 'bg-yellow-400 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs'
              : ''
          }
        >
          {unreadCount !== 0 ? unreadCount : ''}
        </div>
        <div className="rounded-full items-center">{lastMessageTime}</div>
      </div>
    </button>
  );
}
