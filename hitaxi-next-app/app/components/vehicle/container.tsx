'use client';

import React from 'react';
import CustomBT from '../common/Button/Custom-BT';
import { ItemCard } from './item-card';

export default function Container() {
  return (
    <div>
      <ItemCard ItemObj={{ CarModel: 'Model Of car', CarNumber: '12121211', CarType: 'sedan' }} isBottom />
      <CustomBT title="Add New Vehicle" link="/profile/vehicle/add-new" />
    </div>
  );
}
