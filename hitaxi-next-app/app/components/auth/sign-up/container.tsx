'use client';

import { useContext, useEffect, useState } from 'react';
import TelegramIcon from '@/public/svg/telegram-icon.svg';
import GoogleIcon from '@/public/svg/google-icon.svg';
import AppleIcon from '@/public/svg/apple-icon.svg';
import CustomerIcon from '@/public/svg/setting/profile-edit.svg';
import VehicleIcon from '@/public/svg/vehicle/car.svg';

import Link from 'next/link';
import EmailInput from '@/app/components/forms/email-input';
import PasswordInput from '@/app/components/forms/password-input';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '@/app/components/providers/AuthProvider';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGoogleLogin } from '@react-oauth/google';
import { useRegister } from '@/app/core/services/hooks/auth/useRegister';
import toast from 'react-hot-toast';
import { TelegramContext } from '@/app/components/providers/TelegramProvider'; // Import TelegramContext
import { useTelegramRegister } from '@/app/core/services/hooks/auth/useTelegramRegister';
import { ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure, Modal } from '@heroui/modal';

export default function Container(): JSX.Element {
  const router = useRouter();
  const { loginByGoogle } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { mutate: registerMutate } = useRegister(); // Renamed to avoid conflict
  const { mutate: telegramMutate } = useTelegramRegister(); // Renamed to avoid conflict

  const { webApp, user } = useContext(TelegramContext); // Directly access context

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const searchParams = useSearchParams();
  const type = searchParams.get('type');

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object().shape({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string()
        .min(8, 'Password must be 8 characters or more')
        .matches(/[A-Z]/, 'Password must have at least one uppercase letter')
        .matches(/[^a-zA-Z0-9]/, 'Password must have at least one non-alphanumeric character')
        .required('Password is required'),
    }),
    onSubmit: (values) => {
      if (type) {
        type === 'Driver' && registerMutate({ ...values, isDriver: true });
        type === 'Customer' && registerMutate(values);
      } else {
        onOpen();
        toast.error('please select Your Role');
      }
    },
  });

  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        console.log('test3');
        // Send ID Token instead of Access Token
        await loginByGoogle(response.access_token); // Use response.access_token
        router.push('/home');
      } catch (error: any) {
        console.error('Google Login Error:', error);
        toast.error(error.message || 'Google login failed');
      }
    },
    onError: () => {
      toast.error('Login Failed');
    },
  });

  const handleTelegramLogin = async () => {
    if (!user || !webApp) {
      toast.error('Telegram user data not available');
      return;
    }

    try {
      const body = {
        user: {
          id: user.id,
          first_name: user.first_name,
          last_name: user.last_name,
          username: user.username,
          language_code: user.language_code,
          photo_url: user.photo_url,
          allows_write_to_pm: user.allows_write_to_pm,
        },
        hash: webApp.initDataUnsafe.hash, // Use hash from the Telegram WebApp
      };

      telegramMutate(body); // Call the mutate function from the useTelegramRegister hook
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    !type && onOpen();
  }, [type, onOpen]);

  const SelectButton = ({ type }: { type: 'Driver' | 'Customer' }) => {
    const className =
      'cursor-pointer w-1/2 h-[70px] transition-all bg-gray-700 text-white rounded-lg border-primary border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]active:border-b-[2px] active:brightness-90 active:translate-y-[2px] hover:shadow-xl hover:shadow-primary shadow-primary active:shadow-none flex items-center justify-center gap-2 ';

    const clickHandler = () => {
      router.push(`?type=${type}`);
      onOpenChange();
    };

    return (
      <button className={className} onClick={clickHandler}>
        {type} {type === 'Customer' ? <CustomerIcon /> : <VehicleIcon className="dark:stroke-white stroke-black" />}
      </button>
    );
  };

  return (
    <div className="w-full flex flex-col flex-grow">
      <div className="flex flex-col items-center space-y-5 sm:space-y-10 py-3 sm:py-6 max-w-screen-sm">
        <h1 className="text-center text-5xl font-bold leading-tight">Create your Account</h1>

        <div className="text-red-500">
          {formik.errors.password && formik.touched.password && (
            <>
              <p>{formik.errors.password}</p>
            </>
          )}
        </div>

        <div className="flex flex-col flex-grow justify-between space-y-5 sm:space-y-10">
          <form className="flex flex-col items-center justify-center space-y-5" onSubmit={formik.handleSubmit}>
            <EmailInput
              className="w-full"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              errors={formik.errors.email}
            />

            <PasswordInput
              className="w-full"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              errors={formik.errors.password}
            />

            <div className="flex flex-row items-center justify-center w-full">
              <button
                type="submit"
                className="bg-primary w-full hover:bg-yellow-700 rounded-full text-dark1 font-semibold py-4 px-8 justify-center font-urbanist text-base"
              >
                Sign up
              </button>
            </div>

            <div>
              As {type ? type : '.....'} -{' '}
              <span className="text-red-500 cursor-pointer" onClick={onOpenChange}>
                change
              </span>
            </div>

            {error && <div className="text-red-500">{error}</div>}
            {success && <div className="text-green-500">{success}</div>}
          </form>

          <div className="flex flex-row items-center justify-center text-base space-x-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[48px] sm:w-[96px]"
              height="2"
              viewBox="0 0 96 2"
              fill="none"
            >
              <line y1="0.75" x2="96" y2="0.75" stroke="#35383F" />
            </svg>
            <span className="flex-grow text-center">or continue with</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[48px] sm:w-[96px]"
              height="2"
              viewBox="0 0 96 2"
              fill="none"
            >
              <line y1="0.75" x2="96" y2="0.75" stroke="#35383F" />
            </svg>
          </div>

          <div className="flex flex-row justify-center w-full space-x-5">
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => handleTelegramLogin()}
                className="bg-[#1F222A] hover:bg-slate-900 border-[#35383F] border-[1px] rounded-2xl text-white font-semibold py-4 px-8 flex flex-row justify-center font-urbanist text-base "
              >
                <TelegramIcon />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => googleLogin()}
                className="bg-[#1F222A] hover:bg-slate-900 border-[#35383F] border-[1px] rounded-2xl text-white font-semibold py-4 px-8 flex flex-row justify-center font-urbanist text-base "
              >
                <GoogleIcon />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center">
              <button className="bg-[#1F222A] hover:bg-slate-900 border-[#35383F] border-[1px] rounded-2xl text-white font-semibold py-4 px-8 flex flex-row justify-center font-urbanist text-base ">
                <AppleIcon />
              </button>
            </div>
          </div>

          <div className="flex flex-row items-center justify-center font-light text-sm">
            Already have an account?
            <Link className="ml-2 text-primary" href="/login">
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <Modal defaultOpen isOpen={isOpen} placement="bottom" onOpenChange={onOpenChange}>
        <ModalContent>
          <>
            <ModalHeader className="flex flex-col gap-1">Are You Driver Or Customer ?</ModalHeader>
            <ModalBody>
              <div className="w-full h-fit mb-6 gap-[15px] flex justify-between ">
                <SelectButton type="Driver" />
                <SelectButton type="Customer" />
              </div>
            </ModalBody>
          </>
        </ModalContent>
      </Modal>
    </div>
  );
}
