import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import AddressItem from '../items/address-item';
import { useMap } from '../providers/MapProvider.client';

type AddressPredictionProps = {
  query: string;
  finishedSearch: boolean;
  clearHistory: () => void;
};

export default function AddressPrediction({ query, finishedSearch, clearHistory }: AddressPredictionProps) {
  const onSelectAddress = (
    name: string,
    description: string,
    id: string,
    distance: number,
    lat: number,
    lng: number
  ) => {
    // Handle address selection logic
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
  const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteService | null>(null);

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
    setFoundedAddresses([]);
  }, [clearHistory]);

  useEffect(() => {
    if (query && autocompleteService && selectedLocation) {
      console.log('Query:', query);
      autocompleteService.getPlacePredictions({ input: query }, async (suggestions, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && suggestions) {
          const placesWithDistances = await Promise.all(
            suggestions.map(async (suggestion) => {
              try {
                const place = await GoogleMapsService.getInstance().getPlaceDetails(suggestion.place_id);
                const lat = place?.geometry?.location?.lat();
                const lng = place?.geometry?.location?.lng();

                if (lat && lng) {
                  const distance = await GoogleMapsService.getInstance().calculateDistance(selectedLocation, {
                    lat,
                    lng,
                  });
                  return {
                    id: suggestion.place_id,
                    name: suggestion.structured_formatting.main_text,
                    description: suggestion.structured_formatting.secondary_text,
                    distance: Number((Number(distance.distance) / 1000).toFixed(2)),
                    lat,
                    lng,
                  };
                }
              } catch (error) {
                console.error('Error fetching place details:', error);
              }
              return null;
            })
          );
          console.log('Places with distances:', placesWithDistances);
          setFoundedAddresses(
            placesWithDistances
              .filter((place) => place !== null)
              .map((place) => ({
                ...place,
                distance: Number(place!.distance), // Ensure distance is a number
              }))
          );
        } else {
          setFoundedAddresses([]);
        }
      });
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
