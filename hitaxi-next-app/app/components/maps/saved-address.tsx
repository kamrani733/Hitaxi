// In your component (e.g., SelectAddress.tsx or another component)

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store'; // adjust path as needed

export default function AddressList() {
  // Use useSelector to get the current addresses from the Redux store
  const addresses = useSelector(
    (state: RootState) => state.recentAddress.value
  );

  return (
    <div>
      {addresses.length > 0 ? (
        <ul>
          {addresses.map((address, index) => (
            <li key={index}>
              <p>Name: {address.name}</p>
              <p>Description: {address.description}</p>
              <p>Latitude: {address.lat}</p>
              <p>Longitude: {address.lng}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No addresses available</p>
      )}
    </div>
  );
}
