'use client';

import React, { useEffect, useState } from 'react';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';
import SearchInput from '@/app/components/forms/search-input';
import AddressItem from '@/app/components/items/AddressItem';
import searchData from '@/public/mock_data/recent_search.json';

export default function Search() {
  const [searchValue, setSearchValue] = useState('');
  const [addressList, setAddressList] = useState(searchData);
  const [showList, setShowList] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState(null);
  const [layoutName, setLayoutName] = useState('default'); // Set default layout
  const defaultLayout = [
    '1 2 3 4 5 6 7 8 9',
    'q w e r t y u i o p x',
    '{lock} a s d f g h j k l {enter}',
    'z x c v b n m , . / {space} 123',
  ];

  const numericLayout = ['1 2 3 4 x', '5 6 7 8 9', '0 {space} {lock} ABC'];

  // Preload example addresses into local storage
  useEffect(() => {
    const savedAddresses = JSON.parse(
      localStorage.getItem('addresses') || '[]'
    );
    if (savedAddresses.length === 0) {
      localStorage.setItem('addresses', JSON.stringify(searchData));
    }
    setAddressList(savedAddresses.length > 0 ? savedAddresses : searchData);
  }, []);

  const handleFocus = () => {
    setShowList(true);
    setShowKeyboard(true); // Show the virtual keyboard when input is focused
  };

  const handleBlur = () => {
    // Set a timeout to hide the keyboard after 300ms if no typing activity occurs
    setTypingTimeout(
      setTimeout(() => {
        if (!searchValue) {
          // Only hide if the input is empty
          setShowList(false);
          setShowKeyboard(false);
        }
      }, 300)
    );
  };

  const handleAddressClick = (address: {
    name: React.SetStateAction<string>;
  }) => {
    setSearchValue(address.name);
    setShowList(false);
  };

  const onChange = (input: React.SetStateAction<string>) => {
    setSearchValue(input); // Update search value when keyboard input changes
    if (typingTimeout) clearTimeout(typingTimeout); // Clear the timeout if typing occurs
  };

  const onKeyPress = (button: string) => {
    if (button === '123' || button == 'ABC') {
      // Toggle between layouts
      if (layoutName === 'default') {
        setLayoutName('numeric');
      } else {
        setLayoutName('default');
      }
    }
    if (button === '{bksp}') {
      setSearchValue((prev) => prev.slice(0, -1)); // Handle backspace
    } else {
      setSearchValue((prev) => prev + button); // Add button value to search input
    }
  };

  return (
    <div className="flex-grow p-6 h-screen max-w-screen-sm w-full flex flex-col items-center">
      <SearchInput
        value={searchValue}
        onChange={setSearchValue} // Allow for typing in the input field
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder="Search address"
        onSubmit={function (): void {
          throw new Error('Function not implemented.');
        }}
      />

      {/* Show address list */}
      {showList && addressList.length > 0 && (
        <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
          {addressList.map((address, index) => (
            <AddressItem
              key={index}
              name={address.name}
              description={address.description}
              distance={address.distance}
            />
          ))}
        </ul>
      )}

      {/* Show virtual keyboard if needed */}
      {showKeyboard && (
        <div className="h-1/3 overflow-x-auto w-full keyboard-container">
          {/* Make sure the keyboard container has the desired height and overflow */}
          <div className="keyboard-wrapper ">
            {/* Keyboard wrapper to manage layout */}
            <Keyboard
              theme={'hg-theme-default myTheme1'}
              layout={{
                default: defaultLayout,
                numeric: numericLayout,
              }}
              onChange={onChange}
              onKeyPress={onKeyPress}
            />
          </div>
        </div>
      )}
    </div>
  );
}
