'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

type Props = {
  onSubmit?: (destination: string) => void;
  toggleAddressInput: () => void; // Corrected type
  isvisible: boolean;
  isModalVisible: boolean;
};

export default function LocationInput({
  onSubmit,
  toggleAddressInput,
  isvisible,
  isModalVisible,
}: Props) {
  console.log(isModalVisible);
  const [destination, setDestination] = useState('');
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDestination(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit(destination);
    }
  };

  return (
    <>
      {isvisible && (
        <form
          className="max-w-screen-sm w-full bg-light4 gap-2 bottom-[4.5rem] fixed flex flex-col justify-center rounded-md  dark:text-light1 dark:bg-dark2 px-4 py-1 z-50"
          onSubmit={handleSubmit}
        >
          <div
            className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
            onClick={toggleAddressInput} // Toggle visibility on click
          />
          {!isModalVisible && (
            <div className="flex justify-between items-center">
              <input
                type="text"
                className="text-dark1 dark:text-light1 bg-transparent flex rounded-l-md w-full text-xs focus:outline-none"
                placeholder="Where would you go?"
                value={destination}
                onChange={handleInputChange}
              />
              <button
                type="submit"
                className="light:text-gray-400 p-2 rounded-r-xl"
              >
                <FontAwesomeIcon icon={faLocationDot} />
              </button>
            </div>
          )}
        </form>
      )}
    </>
  );
}
