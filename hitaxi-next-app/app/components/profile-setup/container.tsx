'use client';

import { useEffect, useState } from 'react';
import EmailInput from '@/app/components/forms/email-input';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import TextInput from '@/app/components/forms/text-input';
import DateInput from '@/app/components/forms/date-input';
import PhoneInput from '@/app/components/forms/phone-input';
import SelectInput from '@/app/components/forms/select-input';
import { genderOptions } from '@/app/core/constants/gender-options';
import AvatarInput from '@/app/components/forms/avatar-input';
import Modal from '@/app/components/modals/modal';
import LoaderIcon from '@/public/svg/loader.svg';
import { useSetupProfile } from '@/app/core/services/hooks/auth/useSetupProfile';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { getItem, removeItem } from '@/app/core/utils/storage.service';
import router from 'next/router';

export default function Container() {
  const [error, setError] = useState<string | null>(null);
  const { mutate } = useSetupProfile();
  const [userEmail, setUserEmail] = useState<string>('');
  const { User, isSuccess } = useGetUser();

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      phoneNumber: '',
      gender: 'male',
      avatar: undefined,
    },
    validationSchema: Yup.object().shape({
      firstName: Yup.string(),
      lastName: Yup.string(),
      gender: Yup.string(),
    }),
    onSubmit: async (values) => {
      try {
        if (!User) {
          setError('User not found. Please log in again.');
          return;
        }

        mutate({
          firstName: values.firstName,
          lastName: values.lastName,
          dateOfBirth: values.dateOfBirth,
          email: userEmail,
          gender: values.gender,
          phoneNumber: values.phoneNumber,
        });

        const isDriver = getItem('isDriver') === 'true';
        router.push(isDriver ? '/driversetup' : '/home');
      } catch (error) {
        console.error('Profile setup failed:', error);
      }
    },
  });

  useEffect(() => {
    isSuccess && setUserEmail(User.email);
  }, [isSuccess, User]);

  const [isCongratulationsModalOpen, setIsCongratulationsModalOpen] = useState<boolean>(false);

  const openCongratulationsModal = () => {
    setIsCongratulationsModalOpen(true);
  };

  const closeCongratulationsModal = () => {
    setIsCongratulationsModalOpen(false);
  };

  return (
    <div className="flex flex-col items-center py-5 sm:py-10 h-full">
      <form className="flex flex-col items-center justify-between space-y-10 w-full" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col space-y-5 w-full">
          <AvatarInput
            name="avatar"
            value={formik.values.avatar}
            onChange={(value) => formik.setFieldValue('avatar', value)}
            errors={formik.errors.avatar}
          />

          <TextInput
            className="w-full"
            name="firstName" // Should be lowercase "firstName"
            placeholder="First Name"
            value={formik.values.firstName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.firstName}
          />

          <TextInput
            className="w-full"
            name="lastName"
            placeholder="Last Name"
            value={formik.values.lastName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.lastName}
          />

          <DateInput
            className="w-full"
            name="dateOfBirth"
            placeholder="Date of Birth"
            value={formik.values.dateOfBirth}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.dateOfBirth}
          />

          <EmailInput className="w-full" name="email" value={userEmail} />

          <PhoneInput
            className="w-full"
            name="phoneNumber"
            value={formik.values.phoneNumber}
            onChange={(value) => formik.setFieldValue('phoneNumber', value)}
            onBlur={formik.handleBlur}
            errors={formik.errors.phoneNumber}
          />

          <SelectInput
            className="w-full"
            name="gender"
            value={formik.values.gender}
            onChange={(value) => formik.setFieldValue('gender', value)}
            errors={formik.errors.gender}
            options={genderOptions}
          />
        </div>
        {error && <div className="text-red-500">{error}</div>}

        <div className="flex flex-row items-center justify-center w-full">
          <button
            type="submit"
            className="bg-yellow-500 w-full hover:bg-yellow-700 rounded-full text-black font-semibold py-4 px-8 justify-center font-urbanist text-base"
          >
            Continue
          </button>
        </div>
      </form>

      <Modal isOpen={isCongratulationsModalOpen} onClose={closeCongratulationsModal} title="Congratulations!">
        <div className="flex flex-col items-center justify-center space-y-8">
          <p className="font-urbanist text-base text-center">
            Your account is ready to use. You will be redirected to the Home page in a few seconds..
          </p>
          <LoaderIcon className="animate-spin" />
        </div>
      </Modal>
    </div>
  );
}
