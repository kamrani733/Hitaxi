import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';
import AddressItem from '../items/AddressItem';

type AddressPredictionProps = {
  query: string;
  currentLocation: location | null; // Pass current location
  onSelect: (address: {
    id: string;
    name: string;
    description: string;
  }) => void;
};

export default function AddressPrediction({
  query,
  currentLocation,
  onSelect,
}: AddressPredictionProps) {
  const [foundedAddresses, setFoundedAddresses] = useState<
    { id: string; name: string; description: string; distance?: string }[]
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
    if (query && autocompleteService && currentLocation) {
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

                  // Now we have the lat/lng
                  const lat = place.geometry?.location.lat();
                  const lng = place.geometry?.location.lng();

                  // If lat/lng is available, calculate distance
                  if (lat && lng) {
                    const distance =
                      await GoogleMapsService.getInstance().calculateDistance(
                        currentLocation,
                        { lat, lng }
                      );

                    return {
                      id: prediction.place_id,
                      name: prediction.structured_formatting.main_text,
                      description:
                        prediction.structured_formatting.secondary_text,
                      distance: (distance.distance / 1000).toFixed(2),
                    };
                  }
                } catch (error) {
                  console.error('Error fetching place details:', error);
                }
                return null; // Return null if there's an issue
              })
            );

            // Filter out null values and set the founded addresses
            setFoundedAddresses(placesWithDistances.filter(Boolean));
          } else {
            setFoundedAddresses([]);
          }
        }
      );
    }
  }, [query, autocompleteService, currentLocation]);

  return (
    <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
      {foundedAddresses.map((address) => (
        <AddressItem
          key={address.id}
          id={address.id}
          name={address.name}
          description={address.description}
          distance={address.distance}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}
