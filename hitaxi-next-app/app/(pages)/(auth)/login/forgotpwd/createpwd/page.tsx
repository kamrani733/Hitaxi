'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';
import PasswordInput from '@/app/components/forms/password-input';
import Modal from '@/app/components/modals/modal';
import LoaderIcon from '@/public/svg/loader.svg';
import { useResetPassword } from '@/app/hooks/useResetPassword';
import { useGetUser } from '@/app/hooks/useUser';

export default function CreatePassword(): JSX.Element {
  const router = useRouter();
  const { User, isLoading, error } = useGetUser();
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { mutate } = useResetPassword();

  const [selectedButton, setSelectedButton] = useState(null);

  const [isCongratulationsModalOpen, setIsCongratulationsModalOpen] =
    useState<boolean>(false);

  const openCongratulationsModal = () => {
    setIsCongratulationsModalOpen(true);
  };

  const closeCongratulationsModal = () => {
    setIsCongratulationsModalOpen(false);
  };

  const formik = useFormik({
    initialValues: {
      password1: '',
      password2: '',
    },
    validationSchema: Yup.object().shape({
      password1: Yup.string()
        .min(8, 'Must be 8 characters or more')
        .required('Password is Required'),
      password2: Yup.string()
        .min(8, 'Must be 8 characters or more')
        .oneOf([Yup.ref('password1')], 'Passwords must match')
        .required('Password is Required'),
    }),
    onSubmit: (values) => handleError(values),
  });

  const handleError = async (values: any) => {
    try {
      setErrorMessage(null);
      setSuccess(null);

      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setErrorMessage('Please fix the errors in the form before submitting.');
        return;
      }

      if (values.password1 === values.password2) {
        // Fetch current user (e.g., from local storage)
        if (!isLoading && User) {
          setErrorMessage('User not found. Please log in again.');
          return;
        }
        mutate(
          {
            newPassword: values.password1,
            rememberMe: rememberMe,
          },
          {
            onSuccess: () => {
              setSuccess('Your password has been updated successfully!');
              openCongratulationsModal();
            },
            onError: (error) => {
              setErrorMessage(error.message || 'Failed to update password.');
              setSuccess(null);
              if (error.message.includes('401')) {
                router.push('/login'); // Redirect to login page
              }
            },
          }
        );
      } else {
        setErrorMessage('Passwords do not match.');
      }
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message || 'Failed to update password.'
      );
      setSuccess(null);
    }
  };
  const handleRememberMeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRememberMe(event.target.checked);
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
    <div className="w-full flex flex-col flex-grow justify-between">
      <Navbar title={'Create New Password'} hasChildNode={true} />
      <div className="flex flex-col items-center space-y-5 sm:space-y-10 m-6 sm:py-6 max-w-screen-sm">
        <Image
          alt="Forgot_PWD"
          src="/img/create_pwd.png"
          height={250}
          width={275}
        />
      </div>
      <div className="flex flex-col items-start my-3">
        Create Your New Password
      </div>

      <form
        className="flex flex-col items-center justify-center space-y-5"
        onSubmit={formik.handleSubmit}
      >
        <PasswordInput
          key={1}
          className="w-full"
          name="password1"
          value={formik.values.password1}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.password1}
        />
        {formik.touched.password1 && formik.errors.password1 && (
          <div className="text-red-500">{formik.errors.password1}</div>
        )}
        <PasswordInput
          key={2}
          className="w-full"
          name="password2"
          value={formik.values.password2}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.password2}
        />
        {formik.touched.password2 && formik.errors.password2 && (
          <div className="text-red-500">{formik.errors.password2}</div>
        )}

        <div className="flex items-center space-x-2 rounded-2xl">
          <input
            id="rememberMe"
            type="checkbox"
            checked={rememberMe}
            onChange={handleRememberMeChange}
            className="leading-tight border-primary accent-primary dark:text-white bg-transparent border-3 rounded w-4 h-4"
          />
          <label htmlFor="rememberMe" className="text-sm text-gray-500">
            Remember me
          </label>
        </div>

        <div className="flex flex-row items-center justify-center w-full">
          <div className="flex flex-col w-full">
            <button type="submit" className="primary-btn">
              Continue
            </button>
          </div>
        </div>

        {error && <div className="text-red-500">{errorMessage}</div>}
        {success && <div className="text-green-500">{success}</div>}
      </form>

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
