'use client';
import Navbar from '@/app/components/layout/navbar';
import Modal from '@/app/components/modals/modal';
import LoaderIcon from '@/public/svg/loader.svg';
import FingerprintIcon from '@/public/svg/fingerprint.svg'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePIN(): JSX.Element {
  const router=useRouter();
  const [pin, setPin] = useState<string[]>(['', '', '', '']);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const [fieldName, fieldIndex] = name.split('-');
    let fieldIntIndex = parseInt(fieldIndex);

    const newPin = [...pin];
    newPin[fieldIntIndex - 1] = value;
    setPin(newPin);

    // Check if no of char in field == maxlength
    if (value.length >= 1) {
      // It should not be last input field
      if (fieldIntIndex < 4) {
        // Get the next input field using it's name
        const nextfield = document.querySelector(
          `input[name=digit-${fieldIntIndex + 1}]`
        );

        // If found, focus the next field
        if (nextfield !== null && nextfield instanceof HTMLInputElement) {
          nextfield.focus();
        }
      }
    }
  };
  // Function to handle number button clicks
  const enterNumber = (number: number) => {
    const emptyIndex = pin.findIndex((val) => val === '');
    if (emptyIndex !== -1) {
      const newPin = [...pin];
      newPin[emptyIndex] = number.toString(); // Add the clicked number to the first empty input
      setPin(newPin);

      // Move to the next input field
      const nextfield = document.querySelector(
        `input[name=digit-${emptyIndex + 2}]`
      );
      if (nextfield !== null && nextfield instanceof HTMLInputElement) {
        nextfield.focus();
      }
    }
  };
  const deleteNumber = () => {
    const filledIndex = pin.findLastIndex((val) => val !== '');
    if (filledIndex !== -1) {
      const newPin = [...pin];
      newPin[filledIndex] = ''; // Remove the last filled number
      setPin(newPin);

      // Focus on the cleared input
      const previousField = document.querySelector(
        `input[name=digit-${filledIndex + 1}]`
      );
      if (previousField !== null && previousField instanceof HTMLInputElement) {
        previousField.focus();
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const charCode = e.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      e.preventDefault(); // Prevent any non-numeric character
    }
  };

  const [isCongratulationsModalOpen, setIsCongratulationsModalOpen] =
    useState<boolean>(false);

  const openCongratulationsModal = () => {
    setIsCongratulationsModalOpen(true);
  };

  const closeCongratulationsModal = () => {
    setIsCongratulationsModalOpen(false);
  };

  useEffect(() => {
    if (isCongratulationsModalOpen) {
        const timer = setTimeout(() => {
            router.push('/home');
        }, 3000);

        return () => clearTimeout(timer);
    }
}, [isCongratulationsModalOpen, router]);

  return (
    <div className="w-full flex flex-col flex-grow">
      <Navbar title={'Set Your Fingerprint'} hasChildNode={true} />
      <div className="flex flex-col">
        <div className="flex flex-col py-5 my-6">
          <div className="flex justify-center my-6 px-5 text-center">
            Add a fingerprint to make your account more secure
          </div>
        </div>
        <div className="flex flex-col py-6 justify-center items-center">
          <FingerprintIcon />
        </div>
        <div className="flex flex-col my-6">
          <div className="flex justify-center my-6 px-5 text-center">
            Please put your finger on the fingerprint scanner to get started.
          </div>
          <div className="flex flex-row space-x-4">
            <button className="default-btn mt-8 mb-4" onClick={() => openCongratulationsModal()}>Skip</button>
            <button className="primary-btn mt-8 mb-4" onClick={() => openCongratulationsModal()}>Continue</button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isCongratulationsModalOpen}
        onClose={closeCongratulationsModal}
        title="Congratulations!"
      >
        <div className="flex flex-col items-center justify-center space-y-8">
          <p className="font-urbanist text-base text-center">
            Your account is ready to use. You will be redirected to the Home
            page in a few seconds..
          </p>
          <LoaderIcon className="animate-spin" />
        </div>
      </Modal>
    </div>
  );
}
