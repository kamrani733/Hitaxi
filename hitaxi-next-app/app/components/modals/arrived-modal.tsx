'use client';
import React from 'react';
import { EnableLocationIcon } from '../svgs';

type ArrivedTripModalProps = {
  isOpen: boolean;
  onCloseModal: () => void; // Added a prop for closing the modal
};

export default function ArrivedTripModal({
  isOpen,
  onCloseModal,
}: ArrivedTripModalProps) {
  if (!isOpen) return null; // Early return for better readability and performance.

  return (
    <div
      className="fixed inset-0 bg-dark1 bg-opacity-70 z-50 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enable-location-title"
      aria-describedby="enable-location-description"
    >
      <div className="dark:bg-dark2 bg-light2 p-8 w-11/12 max-w-lg gap-4 shadow-lg rounded-2xl flex flex-col justify-between items-center">
        <EnableLocationIcon className="h-50 w-50" />
        <h3
          id="enable-location-title"
          className="text-primary text-xl text-center"
        >
          You have arrived at <br /> your destination!
        </h3>
        <p
          id="enable-location-description"
          className="text-md dark:text-dark8 text-light8 text-center mb-4"
        >
          See you on the next trip :)
        </p>
        <div className="w-[80%] flex flex-col gap-3">
          <button
            onClick={onCloseModal}
            className="bg-primary text-lg text-dark1 font-bold py-4 px-4 rounded-full w-full"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
