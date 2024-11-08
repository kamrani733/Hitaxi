import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  CurrentLocation,
  LocationYellow,
  LocationPointerGray,
  LocationGray,
  FromIcon,
  SaveIcon,
} from '../svgs';
import AddressItem from '../items/AddressItem';

type SelectAddressProps = {
  onSubmit?: (destination: string) => void;
  toggleAddressInput: () => void;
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
  const [inputValue, setInputValue] = useState('');
  const [foundedAddresses, setFoundedAddresses] = useState([]);

  const getAutocompleteSuggestions = useCallback((input: string) => {
    if (!window.google) return;

    const service = new window.google.maps.places.AutocompleteService();

    service.getPlacePredictions(
      { input, types: ['geocode'] },
      (predictions, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          predictions
        ) {
          const suggestions = predictions.map((prediction) => ({
            id: prediction.place_id,
            name: prediction.structured_formatting.main_text,
            description: prediction.structured_formatting.secondary_text,
          }));
          setFoundedAddresses(suggestions);
        } else {
          setFoundedAddresses([]);
        }
      }
    );
  }, []);

  const handleSelectAddress = (address) => {
    setInputValue(address.name);
    setFoundedAddresses([]);
    if (onSubmit) onSubmit(address.name);
  };

  return (
    <>
      {!isvisible && (
        <form
          className="max-w-screen-sm gap-2 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 px-4 py-1 z-100"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit && onSubmit(inputValue);
          }}
        >
          <div
            className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
            onClick={toggleAddressInput}
          />
          <p className="text-center p-1">Select Address</p>

          <div className="flex self-start justify-start items-start w-full">
            <div className="flex flex-col items-center gap-2 mt-1">
              <FromIcon />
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
              <LocationYellow />
            </div>

            <div className="flex flex-col gap-y-4 w-full ml-4">
              <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
                <input
                  type="text"
                  className="dark:text-light1 bg-transparent rounded-l-md w-full text-xs focus:outline-none"
                  placeholder="From"
                  value={inputValue}
                  onChange={handleInputChange}
                />
                <LocationPointerGray />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex ml-1 justify-start items-center gap-x-3">
              <SaveIcon />
              <h4>Saved places</h4>
            </div>
            <ArrowRight />
          </div>

          <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
            {foundedAddresses.map((address) => (
              <AddressItem
                key={address.id}
                id={address.id}
                name={address.name}
                description={address.description}
                distance=""
                finishedSearch={false}
                onClick={() => handleSelectAddress(address)}
              />
            ))}
          </ul>
        </form>
      )}
    </>
  );
}
