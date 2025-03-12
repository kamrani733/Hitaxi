import React from 'react';
import AddressItem from '../items/address-item';

type AddressItemListProps = {
  addresses: {
    id: string;
    name: string;
    description: string;
    distance: number;
  }[];
  onSelect: (address: { id: string; name: string; description: string; distance: number }) => void;
};

const AddressItemList = ({ addresses, onSelect }: AddressItemListProps) => {
  return (
    <ul className="max-w-screen-sm w-full gap-y-4 h-40 overflow-y-auto bg-transparent rounded-md shadow-lg">
      {addresses.map((address) => (
        <AddressItem
          key={address.id}
          id={address.id}
          lat={0.0}
          lng={0.0}
          name={address.name}
          description={address.description}
          distance={address.distance}
          finishedSearch={false}
          onClick={() => {
            onSelect(address);
          }}
        />
      ))}
    </ul>
  );
};

export default AddressItemList;
