import React from 'react';

type NotificationBannerProps = {
  message: string;
  onClose: () => void;
};

export default function NotificationBanner({
  message,
  onClose,
}: NotificationBannerProps) {
  return (
    <div className="fixed font-bold top-0 left-0 w-full bg-yellow-500 text-dark1 py-3 px-5 flex justify-between items-center shadow-md z-50">
      <span className="text-sm">{message}</span>
      <button onClick={onClose} className="text-dark1 font-bold">
        ✕
      </button>
    </div>
  );
}
