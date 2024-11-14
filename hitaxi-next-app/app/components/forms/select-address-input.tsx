import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';
import AddressInput from '../items/AddressInput';
import AddressItemList from '../maps/AddressItemList';
import { useDispatch } from 'react-redux';
import { addAddress } from '@/app/lib/features/AddressSlice';
import {
  ArrowRight,
  FromIcon,
  LocationGray,
  LocationPointerGray,
  LocationYellow,
  SaveIcon,
} from '../svgs';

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
  fromAddressdefault: { lat: number; lng: number };
  toggleAddressInput: () => void;
};

const SelectAddressInput = ({
  onSubmit,
  fromAddressdefault,
  toggleAddressInput,
}: SelectAddressInputProps) => {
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
    address: { name: '', lat: '', lng: '', description: '', id: '' },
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
    address: { name: '', lat: '', lng: '', description: '', id: '' },
  });

  const [foundedAddresses, setFoundedAddresses] = useState<
    { id: string; name: string; description: string; distance: number }[]
  >([]);

  // Get google map service
  const [autocompleteService, setAutocompleteService] =
    useState<google.maps.places.AutocompleteService | null>(null);
  const [debounceTimeout, setDebounceTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);

  const [activeInputType, setActiveInputType] = useState<'from' | 'to'>('from');

  const dispatch = useDispatch();

  // Set by default teh address coms from home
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
  }, [fromAddressdefault]);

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
    setActiveInputType(type);
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const newTimeout = setTimeout(async () => {
      if (autocompleteService) {
        autocompleteService.getPlacePredictions(
          { input: query },
          async (predictions, status) => {
            if (
              status === google.maps.places.PlacesServiceStatus.OK &&
              predictions
            ) {
              try {
                const placesWithDistances = await Promise.all(
                  predictions.map(async (prediction) => {
                    try {
                      const place =
                        await GoogleMapsService.getInstance().getPlaceDetails(
                          prediction.place_id
                        );

                      // Now we have the lat/lng
                      const lat = place?.geometry?.location?.lat();
                      const lng = place?.geometry?.location?.lng();

                      // If lat/lng is available, calculate distance
                      if (lat && lng) {
                        const distance =
                          await GoogleMapsService.getInstance().calculateDistance(
                            fromAddressdefault,
                            { lat, lng }
                          );

                        return {
                          id: prediction.place_id,
                          name: prediction.structured_formatting.main_text,
                          description:
                            prediction.structured_formatting.secondary_text,
                          distance: (
                            parseFloat(distance.distance) / 1000
                          ).toFixed(2),
                        };
                      }
                    } catch (error) {
                      console.error('Error fetching place details:', error);
                    }
                    return null;
                  })
                );
                const placesWithNumericDistance = placesWithDistances
                  .map((place) => {
                    if (place !== null) {
                      return {
                        ...place,
                        distance: parseFloat(place.distance), // Convert 'distance' to number
                      };
                    }
                    return null;
                  })
                  .filter((place) => place !== null); // Remove null values

                // Update the state with the new array where 'distance' is a number
                setFoundedAddresses(placesWithNumericDistance);
              } catch (error) {
                console.error('Error fetching place details:', error);
              }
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
      setInputValueFrom(address.name);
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
      setInputValueTo(address.name);
    }
    dispatch(
      addAddress({
        name: address.name,
        description: address.description,
        id: address.id,
        lat,
        lng,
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
    <div className="bg-dark1 fixed w-full bg-opacity-70 h-screen max-w-screen-sm z-100 items-center content-center">
      <form
        className="max-w-screen-sm gap-4 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 px-4 py-1 z-100"
        onSubmit={handleSubmit}
      >
        <div
          className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
          onClick={toggleAddressInput}
        />
        <p className="text-center p-1">Select Address</p>
        <hr className="w-full my-3 h-[0.5px] bg-gray-800" />

        {/* Input fields */}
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
        <hr className="w-full my-1 h-[0.5px] bg-gray-900 text-gray-600" />

        {/* Saved places */}
        <div className="flex items-center justify-between">
          <div className="flex ml-1 justify-start items-center gap-x-5">
            <SaveIcon />
            <h4>Saved places</h4>
          </div>
          <ArrowRight />
        </div>
        <hr className="wfull my-3 h-[1px] dark:bg-dark3" />

        {/* Address suggestions */}
        <AddressItemList
          addresses={foundedAddresses}
          onSelect={handleSelectAddress}
        />

        {/* Form controls */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={`p-3 ${isFormValid ? 'dark:bg-primary text-light1' : 'bg-dark7 text-light4'} rounded-md`}
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default SelectAddressInput;
