'use client';

import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';
import AddressItem from '../items/AddressItem';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/app/lib/store';
import { addAddress } from '@/app/lib/features/AddressSlice';
import AddressPrediction from '../maps/AddressPrediction';
import DistanceCalculator from '../maps/DistanceCalculator';
import {
  ArrowRight,
  LocationYellow,
  LocationPointerGray,
  LocationGray,
  FromIcon,
  SaveIcon,
} from '../svgs';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { object } from 'yup';

type SelectAddressInputProps = {
  onSubmit?: (
    destination: {
      lat: string;
      lng: string;
      name: string;
      description: string;
      id: string;
    },
    from: {
      lat: string;
      lng: string;
      name: string;
      description: string;
      id: string;
    }
  ) => void;
  fromAddressdefault: object;
  toggleAddressInput: () => void;
};

export default function SelectAddressInput({
  onSubmit,
  fromAddressdefault,
  toggleAddressInput,
}: SelectAddressInputProps) {
  const [inputValueFrom, setInputValueFrom] = useState('');
  const [inputValueTo, setInputValueTo] = useState('');
  const [finalValueFrom, setFinalValueFrom] = useState<{
    address: {
      name: string;
      lat: string;
      lng: string;
      description: string;
      id: string;
    };
  }>({
    address: {
      name: '',
      lat: '',
      lng: '',
      description: '',
      id: '',
    },
  });

  const [finalValueTo, setFinalValueTo] = useState<{
    address: {
      name: string;
      lat: string;
      lng: string;
      description: string;
      id: string;
    };
  }>({
    address: {
      name: '',
      lat: '',
      lng: '',
      description: '',
      id: '',
    },
  });

  const dispatch = useDispatch<AppDispatch>(); // Dispatch type
  // Set the 'from' address if a default value is provided
  useEffect(() => {
    if (fromAddressdefault) {
      setFinalValueFrom({
        address: {
          name: 'Current Location',
          description: 'Current Location',
          id: 'Current Location',
          lat: fromAddressdefault.lat.toString(),
          lng: fromAddressdefault.lng.toString(),
        },
      });
      setInputValueFrom('Current Location');
    }
  }, [fromAddressdefault]); // Only trigger this when 'fromAddressdefault' changes

  const [foundedAddresses, setFoundedAddresses] = useState<
    { id: string; name: string; description: string }[]
  >([]);

  const [autocompleteService, setAutocompleteService] =
    useState<google.maps.places.AutocompleteService | null>(null);

  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  const [activeInputType, setActiveInputType] = useState<'from' | 'to'>('from');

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
    setActiveInputType(type); // Set the active input type here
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

  const handleSelectAddress = async (address: {
    name: string;
    description: string;
    id: string;
  }) => {
    const placeDetails = await GoogleMapsService.getInstance().getPlaceDetails(
      address.id
    );
    const lat = placeDetails?.geometry?.location?.lat() ?? 0;
    const lng = placeDetails?.geometry?.location?.lng() ?? 0;

    if (activeInputType === 'from') {
      setFinalValueFrom({
        address: {
          name: address.name,
          description: address.description,
          id: address.id,
          lat: lat.toString(),
          lng: lng.toString(),
        },
      });
      setInputValueFrom(address.name); // Update input value with the selected address name
    } else {
      setFinalValueTo({
        address: {
          name: address.name,
          description: address.description,
          id: address.id,
          lat: lat.toString(),
          lng: lng.toString(),
        },
      });
      setInputValueTo(address.name); // Update input value with the selected address name
    }
    dispatch(
      addAddress({
        name: address.name,
        description: address.description,
        id: address.id,
        lat: lat,
        lng: lng,
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finalValueFrom && finalValueTo && onSubmit) {
      onSubmit(finalValueTo.address, finalValueFrom.address);
    }
  };

  const isFormValid =
    finalValueFrom.address.name &&
    finalValueFrom.address.lat &&
    finalValueFrom.address.lng &&
    finalValueFrom.address.description &&
    finalValueFrom.address.id &&
    finalValueTo.address.name &&
    finalValueTo.address.lat &&
    finalValueTo.address.lng &&
    finalValueTo.address.description &&
    finalValueTo.address.id;

  return (
    <>
      <div className="bg-dark1 fixed w-full bg-opacity-70 h-screen max-w-screen-sm z-50 items-center content-center">
        <form
          className="max-w-screen-sm gap-4 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 px-4 py-1 z-100"
          onSubmit={handleSubmit} // Add handler here
        >
          <div
            className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
            onClick={toggleAddressInput}
          />
          <p className="text-center p-1">Select Address</p>
          <hr className="w-full my-3 h-[0.5px] bg-gray-800" />

          {/* Input forms */}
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
                  id="From"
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
                  id="To"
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
          <hr className="w-full my-3 h-[0.5px] bg-gray-900 text-gray-600" />

          {/* Saved places */}
          <div className="flex items-center justify-between">
            <div className="flex ml-1 justify-start items-center gap-x-5">
              <SaveIcon />
              <h4>Saved places</h4>
            </div>
            <ArrowRight />
          </div>
          <hr className="wfull my-3 h-[1px] dark:bg-dark3" />

          {/* Show search result */}
          <ul className="max-w-screen-sm w-full gap-y-4 h-40 overflow-y-auto bg-transparent rounded-md shadow-lg">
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

          {/* Submit Button */}
          <button
            type="submit"
            className={`py-2 rounded-md ${
              isFormValid
                ? 'bg-primary text-white'
                : 'bg-gray-400 text-gray-600'
            }`}
            disabled={!isFormValid}
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
