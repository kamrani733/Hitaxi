'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';

export default function SinginWithPwd(): JSX.Element {
  const router = useRouter();
  const [pin, setPin] = useState<string[]>(['', '', '', '']);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prevCount) => prevCount - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [countdown]);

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

  const allDigitsFilled = pin.every((digit) => digit !== '');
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

  const [selectedButton, setSelectedButton] = useState(null);

  const handleButtonClick = (buttonId) => {
    setSelectedButton(buttonId); // Update selected button
  };

  return (
    <div className="w-full flex flex-col flex-grow">
      <Navbar title={'Forgot Password'} hasChildNode={true} />
      <div className="flex flex-col flex-grow justify-between">
        <div className="flex flex-col py-6">
          <div className="flex justify-center my-16 px-5 text-center">
            Code will been sent to .....
          </div>
          <div className="flex flex-col flex-auto space-y-3 mb-10">
            <div className="flex flex-row items-center space-x-3">
              {pin.map((digit, index) => (
                <input
                  key={index}
                  name={`digit-${index + 1}`}
                  maxLength={1}
                  type="text"
                  value={digit}
                  onChange={handleChange}
                  className="w-12 h-12 basis-1/4 py-8 border-2 bg-[#1F222A] border-gray-500 rounded-2xl flex justify-center items-center text-center text-[20px] hover:bg-gray-700"
                  autoFocus={index === 0}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-center px-5 text-center">
            Resend code in
            <span className="text-yellow-500 mx-1">{countdown}</span>s
          </div>
        </div>
        <div className='flex flex-col justify-end items-end'>
          <button
            className="primary-btn mt-8 mb-4"
            onClick={() => router.push('./createpwd')}
          >
            Verify
          </button>
        </div>
        {!allDigitsFilled && (<div className="flex flex-col justify-end h-full">
            <div className="flex flex-col h-1/3 flex-grow">
              <div className="flex flex-col bg-gray-800 rounded-2xl mb-5">
                <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
                      onClick={(): void => enterNumber(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
                  {[4, 5, 6].map((num) => (
                    <button
                      key={num}
                      className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
                      onClick={(): void => enterNumber(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
                  {[7, 8, 9].map((num) => (
                    <button
                      key={num}
                      className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
                      onClick={(): void => enterNumber(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="flex flex-row items-center bg-gray-800 rounded-2xl">
                  <button className="basis-1/3 p-4 hover:bg-gray-700 text-xl rounded-bl-2xl">
                    *
                  </button>
                  <button
                    className="basis-1/3 p-4 hover:bg-gray-700 text-xl"
                    onClick={(): void => enterNumber(0)}
                  >
                    0
                  </button>
                  <button
                    className="basis-1/3 p-4 hover:bg-gray-700 text-xl flex justify-center items-center rounded-br-2xl"
                    onClick={(): void => deleteNumber()}
                  >
                    <svg
                      width="29"
                      height="28"
                      viewBox="0 0 29 28"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g>
                        <path
                          d="M23.6665 7C23.9759 7 24.2727 7.12292 24.4915 7.34171C24.7102 7.5605 24.8332 7.85725 24.8332 8.16667V19.8333C24.8332 20.1428 24.7102 20.4395 24.4915 20.6583C24.2727 20.8771 23.9759 21 23.6665 21H10.8332L4.99983 15.1667C4.71285 14.8458 4.5542 14.4305 4.5542 14C4.5542 13.5695 4.71285 13.1542 4.99983 12.8333L10.8332 7H23.6665Z"
                          stroke="white"
                        />
                        <path
                          d="M18.9997 11.6665L14.333 16.3332M14.333 11.6665L18.9997 16.3332L14.333 11.6665Z"
                          stroke="white"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2983_4003">
                          <rect
                            width="28"
                            height="28"
                            fill="white"
                            transform="translate(0.333008)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
        </div>)}
      </div>
    </div>
  );
}
