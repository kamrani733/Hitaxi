'use client';

import { useState } from 'react';
import TelegramIcon from '@/public/svg/telegram-icon.svg';
import GoogleIcon from '@/public/svg/google-icon.svg';
import AppleIcon from '@/public/svg/apple-icon.svg';
import Link from 'next/link';
import EmailInput from '@/app/components/forms/email-input';
import PasswordInput from '@/app/components/forms/password-input';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useRouter } from 'next/navigation';
import { useGoogleLogin } from '@react-oauth/google';

export default function Signup(): JSX.Element {
  const router = useRouter();
  const { registerByEmail, loginByGoogle } = useAuth();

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
        .min(8, 'Password must be 8 characters or more')
        .matches(/[A-Z]/, 'Password must have at least one uppercase letter')
        .matches(
          /[^a-zA-Z0-9]/,
          'Password must have at least one non-alphanumeric character'
        )
        .required('Password is required'),
    }),
    onSubmit: (values) => {
      handleRegister(values);
    },
  });

  const handleRememberMeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRememberMe(event.target.checked);
  };

  const handleRegister = async (values: any) => {
    try {
<<<<<<< HEAD
      await registerByEmail(values.email, values.password, rememberMe, false);
=======
      //const user = await register(values.email, values.password, rememberMe);
     // saveUserToLocalStorage(user);

>>>>>>> 06b8a81997bf77c92566c8f6f5f6d4285a9021bf
      setSuccess('Successfully registered');
      setError(null);

      // Redirect to Profile page
      router.push(`/profilesetup?email=${encodeURIComponent(values.email)}`);
    } catch (error: any) {
      setError(error.message || 'Registration Failed');
      setSuccess(null);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (response: any) => {
      try {
        await loginByGoogle(response.access_token);

        setSuccess('Successfully registered');
        setError(null);

        router.push('/home');
      } catch (error: any) {
        setError(error.message || 'Register Failed');
        setSuccess(null);
      }
    },
    onError: () => {
      setError('Login Failed');
    },
  });

  return (
    <div className="w-full flex flex-col flex-grow">
      <div className="flex flex-col items-center space-y-5 sm:space-y-10 py-3 sm:py-6 max-w-screen-sm">
        <h1 className="text-center text-5xl font-bold leading-tight">
          Create your Account
        </h1>

        {/* Show validation errors if any */}
        <div className="text-red-500">
          {formik.errors.password && formik.touched.password && (
            <>
              <p>{formik.errors.password}</p>
            </>
          )}
        </div>

        <div className="flex flex-col flex-grow justify-between space-y-5 sm:space-y-10">
          <form
            className="flex flex-col items-center justify-center space-y-5"
            onSubmit={formik.handleSubmit}
          >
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

            <div className="flex items-center space-x-2">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={handleRememberMeChange}
                className="leading-tight border-primary accent-primary bg-transparent border-1 rounded-lg w-6 h-6"
              />
              <label htmlFor="rememberMe" className="text-sm text-gray-500">
                Remember me
              </label>
            </div>

            <div className="flex flex-row items-center justify-center w-full">
              <button
                type="submit"
                className="bg-primary w-full hover:bg-yellow-700 rounded-full text-dark1 font-semibold py-4 px-8 justify-center font-urbanist text-base"
              >
                Sign up
              </button>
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
              <button className="bg-[#1F222A] hover:bg-slate-900 border-[#35383F] border-[1px] rounded-2xl text-white font-semibold py-4 px-8 flex flex-row justify-center font-urbanist text-base ">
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
              {' '}
              Sign in{' '}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
