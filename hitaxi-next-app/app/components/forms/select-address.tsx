import React, { useState, useEffect, useCallback } from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';
import AddressItem from '../items/AddressItem';

import {
  ArrowRight,
  LocationYellow,
  LocationPointerGray,
  LocationGray,
  FromIcon,
  SaveIcon,
} from '../svgs';

type SelectAddressProps = {
  onSubmit?: (
    destination: {
      description: string;
      place_id: string;
      name: string;
    },
    from: { description: string; place_id: string; lat: number; lng: number }
  ) => void;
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
  const [inputValueFrom, setInputValueFrom] = useState('');
  const [inputValueTo, setInputValueTo] = useState('');

  const [finalValueTo, setFinalValueTo] = useState({
    address: {
      name: '',
      description: '',
      place_id: '',
    },
  });

  const [finalValueFrom, setFinalValueFrom] = useState({
    address: {
      name: '',
      description: '',
      place_id: '',
    },
  });
  destination = finalValueTo;
  from = finalValueFrom;
  const [foundedAddresses, setFoundedAddresses] = useState<
    { id: string; name: string; description: string }[]
  >([]);

  const [autocompleteService, setAutocompleteService] =
    useState<google.maps.places.AutocompleteService | null>(null);
  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  useEffect(() => {
    const initializeAutocomplete = async () => {
      const google = await GoogleMapsService.getInstance().loadGoogleMaps();
      if (google && google.maps.places) {
        setAutocompleteService(new google.maps.places.AutocompleteService());
      }
    };
    initializeAutocomplete();
  }, []);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    setInput: React.Dispatch<React.SetStateAction<string>>,
    type: 'from' | 'to'
  ) => {
    const query = event.target.value;
    setInput(query);
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const newTimeout = setTimeout(() => {
      if (autocompleteService) {
        autocompleteService.getPlacePredictions(
          { input: query },
          (predictions, status) => {
            if (
              status === google.maps.places.PlacesServiceStatus.OK &&
              predictions
            ) {
              setFoundedAddresses(
                predictions.map((prediction) => ({
                  id: prediction.place_id,
                  name: prediction.structured_formatting.main_text,
                  description: prediction.structured_formatting.secondary_text,
                }))
              );
            } else {
              setFoundedAddresses([]);
            }
          }
        );
      }
    }, 300);

    setDebounceTimeout(newTimeout);
  };

  const handleSelectAddress = async (
    address: {
      name: string;
      description: string;
      id: string;
    },
    type: 'from' | 'to'
  ) => {
    console.log(address);
    // Set the input value to the address name
    if (type === 'from') {
      setFinalValueFrom({
        address: {
          name: address.name,
          description: address.description,
          place_id: address.id,
        },
      });
    } else {
      setFinalValueTo({
        address: {
          name: address.name,
          description: address.description,
          place_id: address.id,
        },
      });
    }
    setFoundedAddresses([]);

    // Only pass to parent when both addresses are selected
    if (finalValueFrom && finalValueTo && onSubmit) {
      onSubmit(finalValueTo, finalValueFrom); // Pass the correct objects to onSubmit
    }
  };

  return (
    <>
      {!isvisible && (
        <form
          className="max-w-screen-sm gap-2 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 px-4 py-1 z-100"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit && onSubmit(finalValueFrom, finalValueTo);
          }}
        >
          <div
            className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
            onClick={toggleAddressInput}
          />
          <p className="text-center p-1">Select Address</p>

          <div className="flex self-start justify-start items-start w-full pb-2">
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
                  value={inputValueFrom}
                  onChange={(e) =>
                    handleInputChange(e, setInputValueFrom, 'from')
                  }
                />
                <LocationPointerGray />
              </div>
              <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
                <input
                  type="text"
                  className="dark:text-light1 text-dark bg-transparent rounded-l-md w-full text-xs focus:outline-none"
                  placeholder="To"
                  value={inputValueTo}
                  onChange={(e) => handleInputChange(e, setInputValueTo, 'to')}
                />
                <LocationGray />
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

          <ul className="max-w-screen-sm w-full gap-y-4 mt-2 h-40 overflow-y-auto bg-transparent rounded-md shadow-lg">
            {foundedAddresses.map((address) => (
              <AddressItem
                key={address.id}
                id={address.id}
                name={address.name}
                description={address.description}
                distance=""
                finishedSearch={false}
                onClick={() => handleSelectAddress(address, 'from')}
              />
            ))}
          </ul>
        </form>
      )}
    </>
  );
}
