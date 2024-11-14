'use client';
import React, { useEffect, useState } from 'react';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';
import SearchInput from '@/app/components/forms/search-input';
import AddressPrediction from '@/app/components/maps/AddressPrediction';
import NoSearchMatch from '@/app/components/status/NoSearchMatch';
import SearchResultBar from '@/app/components/layout/SearchResultBar';
import GoogleMapsService from '@/app/services/GoogleMapsService';

const defaultLayout = [
  '1 2 3 4 5 6 7 8 9',
  'q w e r t y u i o p x',
  '{lock} a s d f g h j k l',
  'z x c v b n m , . / {space}',
];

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

export default function Search() {
  const [searchValue, setSearchValue] = useState('');
  const [filteredAddresses, setFilteredAddresses] = useState<
    AddressItemProps[]
  >([]);
  const [finishSearch, setFinishSearch] = useState(false);
  const [showList, setShowList] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<null | ReturnType<
    typeof setTimeout
  >>(null);
  const [noMatch, setNoMatch] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<location | null>(null);

  useEffect(() => {
    // Get the current location
    GoogleMapsService.getInstance()
      .getCurrentLocation()
      .then((location) => {
        const completeLocation = {
          id: 'default-id', // You can generate or fetch a proper id
          name: 'Current Location', // This can be a name or a description
          description: 'This is your current location', // Provide some description
          lat: location.lat, // Use the fetched lat value
          lng: location.lng, // Use the fetched lng value
        };
        setCurrentLocation(completeLocation); // Now you're setting the full object
      })
      .catch((err) => console.error('Error fetching current location:', err));
  }, []);

  const handleFocus = () => {
    setShowList(true);
    setShowKeyboard(true);
  };

  const handleBlur = () => {
    if (!searchValue) {
      setShowList(false);
      setShowKeyboard(false);
    }
  };

  const onChange = (input: string) => {
    setSearchValue(input);
    setFinishSearch(false);
    setShowKeyboard(true);
    if (typingTimeout) clearTimeout(typingTimeout);
  };

  const onKeyPress = (button: string) => {
    if (button === '{bksp}') {
      setSearchValue((prev) => prev.slice(0, -1));
    } else {
      setSearchValue((prev) => prev + button);
    }
  };

  const handleFinishSearch = () => {
    setFinishSearch(true);
    setShowKeyboard(false);
  };

  const clearSearchHistory = () => {
    setSearchValue('');
    setNoMatch(false);
    console.log('Search history cleared');
  };

  return (
    <div className="flex-grow p-6 h-screen max-w-screen-sm w-full flex flex-col items-center">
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

      {noMatch ? (
        <div className="max-w-screen-sm mt-4 text-center">
          <NoSearchMatch />
        </div>
      ) : (
        <>
          <AddressPrediction
            query={searchValue}
            currentLocation={currentLocation}
            clearHistory={clearSearchHistory}
            finishedSearch={finishSearch}
          />

          {showKeyboard && (
            <div className="h-1/3 overflow-x-auto w-full keyboard-container">
              <div className="keyboard-wrapper">
                <Keyboard
                  theme={'hg-theme-default myTheme1'}
                  layout={{ default: defaultLayout }}
                  onChange={onChange}
                  onKeyPress={onKeyPress}
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
