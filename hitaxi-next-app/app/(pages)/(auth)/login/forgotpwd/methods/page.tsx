'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import EmailIcon from '@/public/svg/email-icon.svg';
import SmsIcon from '@/public/svg/sms_inbox.svg';
import MessageIcon from '@/public/svg/message_icon.svg';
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
                <SmsIcon />
              </div>
            </div>
            <div className='flex flex-col items-start justify-center p-2'>
              <p className='text-sml text-[#E0E0E0]'>via SMS</p>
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
                <MessageIcon/>
              </div>
            </div>
            <div className='flex flex-col items-start justify-center p-2'>
              <p className='text-sml text-[#E0E0E0]'>via Email</p>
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
