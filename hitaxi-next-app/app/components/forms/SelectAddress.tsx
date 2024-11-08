'use client';
import React from 'react';
import { ArrowRight, CurrentLocation } from '../svgs';
import { LocationYellow } from '../svgs';
import { LocationPointerGray } from '../svgs';
import { LocationGray } from '../svgs';
import { FromIcon } from '../svgs';
import { SaveIcon } from '../svgs';
import { IconWithBorder } from '../svgs/Icons';

type SelectAddressProps = {
  onSubmit?: (destination: string) => void;
  toggleAddressInput: () => void; // Corrected type
  isvisible: boolean;
  from: object;
  destination: object;
};

export default function SelectAddress({
  onSubmit,
  from,
  isvisible,
  destination,
  toggleAddressInput,
}: SelectAddressProps) {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {};

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // if (onSubmit) {
    // }
  };
  return (
    <>
      {!isvisible && (
        <form
          className="max-w-screen-sm gap-2 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md  dark:bg-dark2 px-4 py-1 z-100"
          onSubmit={handleSubmit}
        >
          <div
            className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
            onClick={toggleAddressInput} // Toggle visibility on click
          />
          <p className="text-center p-1"> Select Address</p>
          {/* <div className="flex justify-between items-center"> */}
          <div className="flex self-start justify-start items-start w-full">
            {/* Column for icons and vertical lines */}
            <div className="flex flex-col items-center gap-2 mt-1">
              <FromIcon />

              {/* Vertical lines */}
              <span>
                <div
                  className="text-[0.15rem] text-dark7"
                  style={{ lineHeight: '0.4rem', margin: '0' }}
                >
                  |
                </div>
                <div
                  className="text-[0.25rem] text-dark7"
                  style={{ lineHeight: '0.4rem', margin: '0' }}
                >
                  |
                </div>
                <div
                  className="text-[0.15rem] text-dark7"
                  style={{ lineHeight: '0.4rem', margin: '0' }}
                >
                  |
                </div>
              </span>
              {/* Align the last icon with the second input */}
              <LocationYellow />
            </div>

            {/* Column for the input fields */}
            <div className="flex flex-col gap-y-4 w-full ml-4">
              {/* 'From' input field */}
              <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
                <input
                  type="text"
                  className="dark:text-light1 bg-transparent rounded-l-md w-full text-xs focus:outline-none"
                  placeholder="From"
                />
                <LocationPointerGray />
              </div>

              {/* 'Destination' input field */}
              <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
                <input
                  type="text"
                  className="dark:text-light1 bg-transparent rounded-l-md w-full text-xs focus:outline-none"
                  placeholder="Destination"
                />
                <LocationPointerGray />
              </div>
            </div>
          </div>

          <div className="flex justify-start items-center gap-x-3">
            <SaveIcon />
            <h4>Saved places</h4>
          </div>
        </form>
      )}
    </>
  );
}
