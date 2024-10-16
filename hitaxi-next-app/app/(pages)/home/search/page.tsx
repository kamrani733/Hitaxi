'use client';

import React, { useEffect, useState } from 'react';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';
import SearchInput from '@/app/components/forms/search-input';
import AddressItem from '@/app/components/items/AddressItem';
import searchData from '@/public/mock_data/recent_search.json';
import { useRouter } from 'next/navigation';
const defaultLayout = [
  '1 2 3 4 5 6 7 8 9',
  'q w e r t y u i o p x',
  '{lock} a s d f g h j k l {enter}',
  'z x c v b n m , . / {space} 123',
];

interface AddressItemProps {
  id: string; // or number, depending on your use case
  name: string;
  description: string;
  distance: string;
}

export default function Search() {
  const [searchValue, setSearchValue] = useState('');
  const [addressList, setAddressList] = useState(searchData);
  const [filteredAddresses, setFilteredAddresses] = useState<
    AddressItemProps[]
  >([]);
  const [showList, setShowList] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<null | ReturnType<
    typeof setTimeout
  >>(null);
  const [noMatch, setNoMatch] = useState(false);

  useEffect(() => {
    const savedAddresses = JSON.parse(
      localStorage.getItem('addresses') || '[]'
    );
    if (savedAddresses.length === 0) {
      localStorage.setItem('addresses', JSON.stringify(searchData));
    }
    setAddressList(savedAddresses.length > 0 ? savedAddresses : searchData);
  }, []);

  // Focus behavior
  const handleFocus = () => {
    setShowList(true);
    setShowKeyboard(true);
  };

  // Blur behavior with timeout to hide the list and keyboard
  const handleBlur = () => {
    if (!searchValue) {
      setShowList(false);
      setShowKeyboard(false);
    }
  };

  // Handle address click to set the search value

  // Debounced search input to trigger filtering only after user stops typing
  const onChange = (input: string) => {
    setSearchValue(input);
    if (typingTimeout) clearTimeout(typingTimeout);
    setTypingTimeout(
      setTimeout(() => {
        filterAddresses(input);
      }, 300)
    );
  };

  // Filter addresses based on search input
  const filterAddresses = (input: string) => {
    if (!input) {
      setFilteredAddresses([]);
      setNoMatch(false);
      return;
    }

    const filtered = addressList.filter((address) =>
      address.name.toLowerCase().includes(input.toLowerCase())
    );

    setFilteredAddresses(filtered);
    setNoMatch(filtered.length === 0);
  };

  // Handle virtual keyboard key presses
  const onKeyPress = (button: string) => {
    if (button === '{enter}') {
      handleSearch();
    } else if (button === '{bksp}') {
      setSearchValue((prev) => prev.slice(0, -1));
    } else {
      setSearchValue((prev) => prev + button);
    }
  };

  const handleSearch = () => {
    const filtered = searchData.filter((address) =>
      address.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setFilteredAddresses(filtered);
  };

  return (
    <div className="flex-grow p-6 h-screen max-w-screen-sm w-full flex flex-col items-center">
      <SearchInput
        value={searchValue}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder="Search address"
        onSubmit={handleSearch} // This will handle the search on submit or click
      />

      {noMatch ? (
        <div className="mt-4 text-center">
          <p>{`"${searchValue}" was not available.`}</p>
        </div>
      ) : (
        showList &&
        filteredAddresses.length > 0 && (
          <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
            {filteredAddresses.map((address) => (
              <AddressItem
                key={address.id}
                id={address.id}
                name={address.name}
                description={address.description}
                distance={address.distance}
              />
            ))}
          </ul>
        )
      )}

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
    </div>
  );
}
