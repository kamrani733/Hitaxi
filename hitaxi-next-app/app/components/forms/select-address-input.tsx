import React, { useState, useEffect, useRef, useMemo } from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import AddressItemList from '../maps/address-item-list';
import { useDispatch } from 'react-redux';
import { addAddress } from '@/app/lib/features/AddressSlice';
import { ArrowRight, SaveIcon } from '../svgs';
import AddreessSelectInput from './address-select-input';
import { useMap } from '@/app/components/providers/MapProvider.client';
import CustomLocation from '../maps/custom-location';

type SelectAddressInputProps = {
  onSubmit?: () => void;
  toggleAddressInput: () => void;
};

const SelectAddressInput = ({ toggleAddressInput, onSubmit }: SelectAddressInputProps) => {
  const [inputValueFrom, setInputValueFrom] = useState('');
  const { updateAddresses, selectedLocation } = useMap();
  const [showCustomMap, setShowCustomMap] = useState(false);
  const [activeAddressType, setActiveAddressType] = useState<'from' | 'to'>('from');
  const [inputValueTo, setInputValueTo] = useState('');
  const [finalValueFrom, setFinalValueFrom] = useState<{
    address: {
      name: string;
      lat: string;
      lng: string;
      description: string;
      id: string;
      distance: number;
    };
  }>({
    address: {
      name: '',
      lat: '',
      lng: '',
      description: '',
      id: '',
      distance: 0,
    },
  });

  const [finalValueTo, setFinalValueTo] = useState<{
    address: {
      name: string;
      lat: string;
      lng: string;
      description: string;
      id: string;
      distance: number;
    };
  }>({
    address: {
      name: '',
      lat: '',
      lng: '',
      description: '',
      id: '',
      distance: 0,
    },
  });

  const [foundedAddresses, setFoundedAddresses] = useState<
    { id: string; name: string; description: string; distance: number }[]
  >([]);

  // Get google map service
  const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteService | null>(null);
  const [debounceTimeout, setDebounceTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [activeInputType, setActiveInputType] = useState<'from' | 'to'>('from');

  const dispatch = useDispatch();

  // Set by default teh address coms from home
  useEffect(() => {
    if (selectedLocation) {
      setFinalValueFrom({
        address: {
          name: 'Current Location',
          description: 'Current Location',
          id: 'Current-Location-id',
          lat: selectedLocation.lat.toString(),
          lng: selectedLocation.lng.toString(),
          distance: 0,
        },
      });
      setInputValueFrom('Current Location');
    }
  }, [selectedLocation]);

  useEffect(() => {
    const initializeAutocomplete = async () => {
      const google = await GoogleMapsService.getInstance().loadGoogleMaps();
      if (google && google.maps.places) {
        setAutocompleteService(new google.maps.places.AutocompleteService());
      }
    };

    initializeAutocomplete();
  }, []);

  // Handler to open the custom map
  const handleOpenCustomMap = (type: 'from' | 'to') => {
    setActiveAddressType(type);
    setShowCustomMap(true);
  };

  // Handler when location selection is complete
  const handleCustomLocationComplete = async (newAddress: {
    name: string;
    lat: string;
    lng: string;
    description: string;
    id: string;
  }) => {
    if (!selectedLocation) return;
    try {
      const distance = await GoogleMapsService.getInstance().calculateDistance(selectedLocation, {
        lat: Number(newAddress.lat),
        lng: Number(newAddress.lng),
      });
      const distanceInKm = (parseFloat(distance.distance) / 1000).toFixed(2);
      const updatedAddress = {
        ...newAddress,
        distance: parseFloat(distanceInKm),
      };

      if (activeAddressType === 'from') {
        setInputValueFrom(updatedAddress.name);

        setFinalValueFrom({
          address: {
            ...updatedAddress,
            lat: updatedAddress.lat.toString(),
            lng: updatedAddress.lng.toString(),
            description: updateAddresses?.description ?? updatedAddress.description, // Ensure it's not undefined
            id: updatedAddress.id,
            distance: updatedAddress.distance,
          },
        });
        setFinalValueTo({
          address: {
            ...finalValueTo.address,
            distance: updatedAddress.distance,
          },
        });
      } else {
        setInputValueTo(updatedAddress.name);
        setFinalValueTo({
          address: {
            ...updatedAddress,
            lat: updatedAddress.lat.toString(),
            lng: updatedAddress.lng.toString(),
            description: updatedAddress.description, // Fix: Use `updatedAddress.description`
            id: updatedAddress.id,
            distance: updatedAddress.distance,
          },
        });
        setFinalValueFrom({
          address: {
            ...finalValueFrom.address,
            distance: updatedAddress.distance,
          },
        });
      }
      setShowCustomMap(false);
    } catch (error) {
      console.error('Error calculating distance:', error);
    }
  };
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
        autocompleteService.getPlacePredictions({ input: query }, async (predictions, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
            try {
              const placesWithDistances = await Promise.all(
                predictions.map(async (prediction) => {
                  try {
                    const place = await GoogleMapsService.getInstance().getPlaceDetails(prediction.place_id);

                    // Now we have the lat/lng
                    const lat = place?.geometry?.location?.lat();
                    const lng = place?.geometry?.location?.lng();

                    // If lat/lng is available, calculate distance
                    if (lat && lng) {
                      const distance = await GoogleMapsService.getInstance().calculateDistance(selectedLocation, {
                        lat,
                        lng,
                      });
                      if (
                        distance &&
                        (typeof distance.distance === 'number' || typeof distance.distance === 'string')
                      ) {
                        return {
                          id: prediction.place_id,
                          name: prediction.structured_formatting.main_text,
                          description: prediction.description,
                          distance: (parseFloat(distance.distance) / 1000).toFixed(2),
                        };
                      }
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
        });
      }
    }, 300);

    setDebounceTimeout(newTimeout);
  };

  const handleSelectAddress = async (address: { name: string; description: string; id: string; distance: number }) => {
    const placeDetails = await GoogleMapsService.getInstance().getPlaceDetails(address.id);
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
          distance: address.distance, // Include the distance
        },
      });
      setFinalValueTo({
        address: {
          ...finalValueTo.address,
          distance: address.distance,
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
          distance: address.distance, // Dispatch with distance
        },
      });
      setFinalValueFrom({
        address: {
          ...finalValueFrom.address,
          distance: address.distance,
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

  const isFormValid = useMemo(() => {
    if (
      !finalValueFrom?.address?.id ||
      !finalValueTo?.address?.id ||
      !finalValueFrom?.address?.description ||
      !finalValueTo?.address?.description
    )
      return false;

    return (
      finalValueFrom.address.name.trim() !== '' &&
      finalValueFrom.address.lat &&
      finalValueFrom.address.lng &&
      finalValueFrom.address.description.trim() !== '' &&
      finalValueFrom.address.id.trim() !== '' &&
      finalValueTo.address.name.trim() !== '' &&
      finalValueTo.address.lat &&
      finalValueTo.address.lng &&
      finalValueTo.address.description.trim() !== '' &&
      finalValueTo.address.id.trim() !== ''
    );
  }, [finalValueFrom, finalValueTo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    if (finalValueFrom && finalValueTo && onSubmit) {
      updateAddresses(finalValueFrom.address, finalValueTo.address);
      onSubmit();
    }
  };

  return (
    <div className="dark:bg-dark1 bg-light fixed w-full bg-opacity-70 h-screen max-w-screen-sm z-100 items-center content-center">
      <div className="max-w-screen-sm gap-4 w-full bg-light5 bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 px-4 py-1 z-100">
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" onClick={toggleAddressInput} />
        <p className="text-center p-1">Select Address</p>
        <hr className="w-full my-3 h-[0.5px] bg-gray-800 " />

        {/* Input fields */}
        <AddreessSelectInput
          inputValueFrom={inputValueFrom}
          inputValueTo={inputValueTo}
          setInputValueFrom={setInputValueFrom}
          setInputValueTo={setInputValueTo}
          handleInputChange={handleInputChange}
          onLocationIconClick={handleOpenCustomMap} // Pass the callback here
        />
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
        <AddressItemList addresses={foundedAddresses} onSelect={handleSelectAddress} />

        {/* Form controls */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={`p-3 ${isFormValid ? 'bg-primary text-light1' : 'bg-dark7 text-light4'} rounded-md`}
        >
          Continue
        </button>
      </div>
      {showCustomMap && (
        <CustomLocation
          address={
            activeAddressType === 'from'
              ? finalValueFrom.address.lat && finalValueFrom.address.lng
                ? finalValueFrom.address
                : {
                    name: 'Current Location',
                    description: 'Current Location',
                    id: selectedLocation.id,
                    lat: selectedLocation.lat.toString(),
                    lng: selectedLocation.lng.toString(),
                  }
              : finalValueTo.address.lat && finalValueTo.address.lng
                ? finalValueTo.address
                : {
                    name: 'Current Location',
                    description: 'Current Location',
                    id: selectedLocation.id,
                    lat: selectedLocation.lat.toString(),
                    lng: selectedLocation.lng.toString(),
                  }
          }
          onComplete={handleCustomLocationComplete}
        />
      )}
    </div>
  );
};

export default SelectAddressInput;
