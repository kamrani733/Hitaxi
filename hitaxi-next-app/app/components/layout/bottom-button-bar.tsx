'use client';
import { ArrowIcon } from '../svgs';

type ButtomButtonBarProp = {
  buttonText: string;
  onClick: () => void; // Handle click events
};

export default function ButtomButtonBar({
  buttonText,
  onClick,
}: ButtomButtonBarProp) {
  return (
    <div className="fixed bottom-0 max-w-screen-sm w-full flex rounded-3xl items-center z-20 p-6 pb-9 dark:bg-dark1">
      {/* Adjusted z-index */}
      <button
        onClick={onClick}
        className="rounded-full p-3 shadow-lg w-full bg-primary text-dark1 font-bold text-center flex items-center justify-center"
      >
        {buttonText}
        <ArrowIcon className="ml-2 mt-1" />
        {/* Adds some space between the text and icon */}
      </button>
    </div>
  );
}
