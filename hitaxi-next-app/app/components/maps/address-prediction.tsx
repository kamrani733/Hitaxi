import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import AddressItem from '../items/address-item';
import { useMap } from '../providers/MapProvider.client';

type location = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
};

type AddressPredictionProps = {
  query: string;
  finishedSearch: boolean;
  clearHistory: () => void; // Add clearHistory prop
};

export default function AddressPrediction({
  query,
  finishedSearch,
  clearHistory,
}: AddressPredictionProps) {
  const onSelectAddress = (
    name: string,
    description: string,
    id: string,
    distance: number,
    lat: number,
    lng: number
  ) => {
    // You can update state or perform any action on address selection
  };

  const { selectedLocation } = useMap();

  const [foundedAddresses, setFoundedAddresses] = useState<
    {
      id: string;
      name: string;
      description: string;
      distance: number;
      lat: number;
      lng: number;
    }[]
  >([]);
  const [autocompleteService, setAutocompleteService] =
    useState<google.maps.places.AutocompleteService | null>(null);

  useEffect(() => {
    const initializeAutocomplete = async () => {
      const google = await GoogleMapsService.getInstance().loadGoogleMaps();
      if (google && google.maps.places) {
        setAutocompleteService(new google.maps.places.AutocompleteService());
      }
    };
    initializeAutocomplete();
  }, []);

  useEffect(() => {
    // Whenever clearHistory is called, reset founded addresses
    setFoundedAddresses([]);
  }, [clearHistory]);
  useEffect(() => {
    if (query && autocompleteService && selectedLocation) {
      autocompleteService.getPlacePredictions(
        { input: query },
        async (predictions, status) => {
          if (
            status === google.maps.places.PlacesServiceStatus.OK &&
            predictions
          ) {
            // Fetch full place details (including coordinates)
            const placesWithDistances = await Promise.all(
              predictions.map(async (prediction) => {
                try {
                  const place =
                    await GoogleMapsService.getInstance().getPlaceDetails(
                      prediction.place_id
                    );
                  const lat = place?.geometry?.location?.lat();
                  const lng = place?.geometry?.location?.lng();

                  if (lat && lng) {
                    const distance =
                      await GoogleMapsService.getInstance().calculateDistance(
                        selectedLocation,
                        { lat, lng }
                      );
                    const distanceString =
                      (typeof distance.distance === 'string'
                        ? parseFloat(distance.distance) // Convert string to number if necessary
                        : distance.distance) / 1000;
                    const formattedDistanceString = distanceString.toFixed(2);

                    return {
                      id: prediction.place_id,
                      name: prediction.structured_formatting.main_text,
                      description:
                        prediction.structured_formatting.secondary_text,
                      distance: formattedDistanceString, // Store as a string
                      lat: lat,
                      lng: lng,
                    };
                  }
                } catch (error) {
                  console.error('Error fetching place details:', error);
                }
                return null; // Return null if there's an issue
              })
            );

            // Filter out null values and set the founded addresses
            const placesWithNumericDistance = placesWithDistances
              .map((place) => {
                if (place !== null) {
                  return {
                    ...place,
                    distance: parseFloat(place.distance) || 0, // Convert 'distance' to number and provide fallback if NaN
                  };
                }
                return null;
              })
              .filter((place) => place !== null); // Remove null values

            // Update the state with the new array where 'distance' is a number
            setFoundedAddresses(placesWithNumericDistance);
          } else {
            setFoundedAddresses([]);
          }
        }
      );
    }
  }, [query, autocompleteService, selectedLocation]);

  return (
    <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
      {foundedAddresses.length > 0 &&
        foundedAddresses.map((address) => (
          <AddressItem
            finishedSearch={finishedSearch}
            key={address.id}
            id={address.id}
            name={address.name}
            description={address.description}
            distance={address.distance}
            lat={address.lat}
            lng={address.lng}
            onClick={onSelectAddress}
          />
        ))}
    </ul>
  );
}
