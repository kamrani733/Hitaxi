import ContactPicker from '@/app/components/common/contact-picker';
import GeoLocationPicker from '@/app/components/common/geolocation-picker';
import React from 'react';

export default function page() {
  return (
    <div>
      <GeoLocationPicker />
      <ContactPicker />
    </div>
  );
}
