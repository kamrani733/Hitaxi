'use client';

import React, { useEffect, useState } from 'react';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';
import SearchInput from '@/app/components/forms/search-input';
import AddressItem from '@/app/components/items/AddressItem';
import searchData from '@/public/mock_data/recent_search.json';
import NoSearchMatch from '@/app/components/status/NoSearchMatch';
import SearchResultBar from '@/app/components/layout/SearchResultBar';

const defaultLayout = [
  '1 2 3 4 5 6 7 8 9',
  'q w e r t y u i o p x',
  '{lock} a s d f g h j k l',
  'z x c v b n m , . / {space}',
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
  const [finishSearch, setFinishSearch] = useState(false);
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
    setTypingTimeout(
      setTimeout(() => {
        filterAddresses(input);
      }, 300)
    );
  };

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

  // Function to clear search history
  const clearSearchHistory = () => {
    localStorage.removeItem('addresses'); // Clear addresses from local storage
    setAddressList([]); // Clear state
    setFilteredAddresses([]); // Clear filtered results
    setSearchValue(''); // Reset search input
    setNoMatch(false); // Reset no match state
    setShowList(false); // Hide search result list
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
        clearSearchHistory={clearSearchHistory} // Pass clearSearchHistory to SearchResultBar
      />

      {noMatch ? (
        <div className="max-w-screen-sm mt-4 text-center">
          <NoSearchMatch />
        </div>
      ) : (
        <>
          {showList && (
            <ul className="max-w-screen-sm w-full gap-y-4 mt-2 max-h-[calc(100vh-5rem-200px)] overflow-y-auto bg-transparent rounded-md shadow-lg">
              {filteredAddresses.map((address) => (
                <AddressItem
                  key={address.id}
                  id={address.id}
                  name={address.name}
                  description={address.description}
                  distance={address.distance}
                  finishedSearch={finishSearch}
                />
              ))}
            </ul>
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
        </>
      )}
    </div>
  );
}
