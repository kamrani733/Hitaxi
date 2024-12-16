'use client';

import { isContactPickerSupported } from '@/app/core/utils/ContactPickerSupport';
import React from 'react';

const ContactPicker = () => {
  const getContacts = async () => {
    if (isContactPickerSupported()) {
      try {
        const contacts = await navigator.contacts!.select(
          ['name', 'email', 'tel'],
          {
            multiple: true,
          }
        );

        console.log('Selected Contacts:', contacts);
      } catch (error) {
        console.error('Error accessing contacts:', error);
      }
    } else {
      alert('Contact Picker API is not supported in this browser.');
    }
  };

  return (
    <div>
      <button
        onClick={getContacts}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Pick Contacts
      </button>
    </div>
  );
};

export default ContactPicker;
