'use client';

import React, { useEffect, useState } from 'react';
import 'react-simple-keyboard/build/css/index.css';
import SearchInput from '@/app/components/forms/search-input';
import AddressPrediction from '@/app/components/maps/address-prediction';
import NoSearchMatch from '@/app/components/status/no-search-match';
import SearchResultBar from '@/app/components/layout/search-result-bar';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import { useMap } from '@/app/components/providers/MapProvider.client';

type location = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
};

interface AddressItemProps {
  id: string;
  name: string;
  description: string;
  distance: string;
}

export default function Container() {
  const [searchValue, setSearchValue] = useState('');
  const [filteredAddresses, setFilteredAddresses] = useState<AddressItemProps[]>([]);
  const [finishSearch, setFinishSearch] = useState(false);
  const [showList, setShowList] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<null | ReturnType<typeof setTimeout>>(null);
  const [noMatch, setNoMatch] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<location | null>(null);
  const { selectedLocation } = useMap();

  useEffect(() => {
    if (selectedLocation) {
      setCurrentLocation({
        name: 'Current Location',
        description: 'Current Location',
        id: 'Current Location',
        lat: selectedLocation.lat.toString(),
        lng: selectedLocation.lng.toString(),
      });
    } else {
      GoogleMapsService.getInstance()
        .getCurrentLocation()
        .then((location) => {
          setCurrentLocation({
            id: 'default-id',
            name: 'Current Location',
            description: 'This is your current location',
            lat: location.lat,
            lng: location.lng,
          });
        })
        .catch((err) => console.error('Error fetching current location:', err));
    }
  }, [selectedLocation]);

  const handleFocus = () => {
    setShowList(true);
  };

  const handleBlur = () => {
    if (!searchValue) {
      setShowList(false);
    }
  };

  const onChange = (input: string) => {
    setSearchValue(input);
    setFinishSearch(false);
    if (typingTimeout) clearTimeout(typingTimeout);
  };

  const handleFinishSearch = () => {
    setFinishSearch(true);
  };

  const clearSearchHistory = () => {
    setSearchValue('');
    setNoMatch(false);
    console.log('Search history cleared');
  };

  return (
    <div className="h-screen max-w-screen-sm w-full flex flex-col items-center">
      {/* Container for the search input and result bar */}
      <div className="p-6 w-full flex flex-col items-center">
        <SearchInput
          value={searchValue}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Search address"
          onSubmit={handleFinishSearch}
        />
        <SearchResultBar
          searchedItem={searchValue}
          finishedSearch={finishSearch}
          lenghtFounded={filteredAddresses.length}
          clearSearchHistory={clearSearchHistory}
        />
      </div>

      {/* Conditionally render the no-match message or predictions */}
      {noMatch ? (
        <div className="max-w-screen-sm mt-4 text-center">
          <NoSearchMatch />
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto p-4 w-full">
          <AddressPrediction query={searchValue} clearHistory={clearSearchHistory} finishedSearch={finishSearch} />
        </div>
      )}
    </div>
  );
}
