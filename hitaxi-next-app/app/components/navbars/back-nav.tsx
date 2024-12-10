'use client';
import { usePathname } from 'next/navigation';
import { BackIcon, ChatIcon } from '../svgs';

type HeaderNavProps = {
  headerName: string;
  onClick: () => void; // Handle click events
};

export default function BackNav({ headerName, onClick }: HeaderNavProps) {
  return (
    <div className="fixed top-0  max-w-screen-sm  w-full flex items-center justify-between z-20 p-4 bg-light1 dark:bg-dark1">
      {/* Adjusted z-index */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onClick}
          className=" rounded-full shadow-lg w-8 h-8 flex items-center justify-center"
        >
          <BackIcon className="dark:text-light1 text-dark1 w-4 h-4" />
        </button>
        <span className="mr-1 font-bold">{headerName}</span>
      </div>
      <ChatIcon className="text-light1" />
    </div>
  );
}
