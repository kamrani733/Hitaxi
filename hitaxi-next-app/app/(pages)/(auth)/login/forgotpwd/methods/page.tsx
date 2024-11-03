'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import EmailIcon from '@/public/svg/email-icon.svg';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { login, saveUserToLocalStorage } from '@/app/services/auth';
import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';

export default function SinginWithPwd(): JSX.Element {
  const router = useRouter();

  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object().shape({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string()
        .min(8, 'Must be 8 characters or more')
        .required('Required'),
    }),
    onSubmit: (values) => handleLogin(values),
  });

  const handleLogin = async (values: any) => {
    try {
      const user = await login(values.email, values.password, rememberMe);
      saveUserToLocalStorage(user);

      setSuccess('Successfully logged in');
      setError(null);

      // Redirect to Profile Setup page
      router.push('/profilesetup');
    } catch (error: any) {
      setError(error.message || 'Login Failed');
      setSuccess(null);
    }
  };

  const handleRememberMeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRememberMe(event.target.checked);
  };

  const [selectedButton, setSelectedButton] = useState(null);

  const handleButtonClick = (buttonId : any) => {
    setSelectedButton(buttonId); // Update selected button
  };

  return (
    <div className="w-full flex flex-col flex-grow">
      <Navbar title={'Forgot Password'} hasChildNode={true} />
      <div className="flex flex-col items-center space-y-5 sm:space-y-10 py-3 sm:py-6 max-w-screen-sm">
        <Image
          alt="Forgot_PWD"
          src="/img/forgot_pwd.png"
          height={250}
          width={275}
        />
      </div>
      <div className="flex flex-col items-center my-2">
        Select which contact details should we use to reset your password
      </div>
      <div className="flex flex-col space-y-4 my-6">
        <div
          onClick={() => handleButtonClick('A')}
          className={`flex flex-col h-[128px] rounded-3xl ${
            selectedButton === 'A' ? 'border-[3px] border-yellow-500' : ''
          } bg-[#1F222A]`}
        >
          <div className="flex flex-row w-full h-full px-[10px]">
            <div className="flex flex-col justify-center items-center">
              <div className="rounded-full p-6 bg-gray-700">
                <svg
                  width="32"
                  height="33"
                  viewBox="0 0 32 33"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M2.66602 16.6866C2.66602 9.66275 8.27935 3.33325 16.026 3.33325C23.5993 3.33325 29.3327 9.54257 29.3327 16.6466C29.3327 24.8856 22.6127 29.9999 15.9993 29.9999C13.8127 29.9999 11.386 29.4124 9.43935 28.264C8.75935 27.85 8.18602 27.5429 7.45268 27.7833L4.75935 28.5845C4.07935 28.7981 3.46602 28.264 3.66602 27.5429L4.55935 24.5517C4.70602 24.1378 4.67935 23.6971 4.46602 23.3499C3.31935 21.2401 2.66602 18.93 2.66602 16.6866ZM14.266 16.6866C14.266 17.6347 15.026 18.3958 15.9727 18.4092C16.9193 18.4092 17.6793 17.6347 17.6793 16.7C17.6793 15.7519 16.9193 14.9907 15.9727 14.9907C15.0393 14.9774 14.266 15.7519 14.266 16.6866ZM20.4127 16.7C20.4127 17.6347 21.1727 18.4092 22.1193 18.4092C23.066 18.4092 23.826 17.6347 23.826 16.7C23.826 15.7519 23.066 14.9907 22.1193 14.9907C21.1727 14.9907 20.4127 15.7519 20.4127 16.7ZM9.82602 18.4092C8.89268 18.4092 8.11935 17.6347 8.11935 16.7C8.11935 15.7519 8.87935 14.9907 9.82602 14.9907C10.7727 14.9907 11.5327 15.7519 11.5327 16.7C11.5327 17.6347 10.7727 18.3958 9.82602 18.4092Z"
                    fill="url(#paint0_linear_1248_41306)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_1248_41306"
                      x1="29.3327"
                      y1="29.9999"
                      x2="-2.39826"
                      y2="20.7998"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#FEBB1B" />
                      <stop offset="1" stop-color="#FFC740" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className='flex flex-col items-start justify-center p-2'>
              <p className='text-sml'>via SMS</p>
              + 1 111 *******9
            </div>
          </div>
        </div>
        <div
          onClick={() => handleButtonClick('B')}
          className={`flex flex-col h-[128px] rounded-3xl ${
            selectedButton === 'B' ? 'border-[3px] border-yellow-500' : ''
          } bg-[#1F222A]`}
        >
          <div className="flex flex-row w-full h-full px-[10px]">
            <div className="flex flex-col justify-center items-center">
              <div className="rounded-full p-6 bg-gray-700">
                <svg
                  width="28"
                  height="25"
                  viewBox="0 0 28 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M20.5866 0.666626C22.3746 0.666626 24.0946 1.37329 25.36 2.64129C26.6266 3.90663 27.3346 5.61329 27.3346 7.39996V17.9333C27.3346 21.6533 24.308 24.6666 20.5866 24.6666H7.41463C3.6933 24.6666 0.667969 21.6533 0.667969 17.9333V7.39996C0.667969 3.67996 3.67997 0.666626 7.41463 0.666626H20.5866ZM22.708 9.38663L22.8146 9.27996C23.1333 8.89329 23.1333 8.33329 22.8 7.94663C22.6146 7.74796 22.36 7.62663 22.0946 7.59996C21.8146 7.58529 21.548 7.67996 21.3466 7.86663L15.3346 12.6666C14.5613 13.308 13.4533 13.308 12.668 12.6666L6.66797 7.86663C6.2533 7.55996 5.67997 7.59996 5.33464 7.95996C4.97464 8.31996 4.93464 8.89329 5.23997 9.29329L5.41464 9.46663L11.4813 14.2C12.228 14.7866 13.1333 15.1066 14.0813 15.1066C15.0266 15.1066 15.948 14.7866 16.6933 14.2L22.708 9.38663Z"
                    fill="url(#paint0_linear_3470_8925)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_3470_8925"
                      x1="27.3346"
                      y1="24.6666"
                      x2="-3.82943"
                      y2="14.6269"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#FEBB1B" />
                      <stop offset="1" stop-color="#FFC740" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className='flex flex-col items-start justify-center p-2'>
              <p className='text-sml'>via Email</p>
              and ***ley@yourdomain.com
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <button
          onClick={() => {
            if (selectedButton) {
              // Continue action here, e.g., navigate to the next page or submit the selection
              console.log('Selected button:', selectedButton);
              router.push('./OTP')
            } else {
              alert('Please select an option before continuing.');
            }
          }}
          className="primary-btn"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
