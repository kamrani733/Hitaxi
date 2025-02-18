'use client';

import { useEffect, useState } from 'react';
import EmailInput from '@/app/components/forms/email-input';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import TextInput from '@/app/components/forms/text-input';
import UploadFile from '@/app/components/forms/upload-file';
import Modal from '@/app/components/modals/modal';
import LoaderIcon from '@/public/svg/loader.svg';
import { useSetupProfile } from '@/app/core/services/hooks/auth/useSetupProfile';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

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
          <TextInput
            className="w-full"
            name="firstName"
            placeholder="First Name"
            value={formik.values.firstName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.firstName}
          />
          <UploadFile
            name="avatar"
            value={formik.values.avatar}
            placeholder="Licence Card Image (jpg)"
            onChange={(value) => formik.setFieldValue('avatar', value)}
            errors={formik.errors.avatar}
          />
          <UploadFile
            name="avatar"
            value={formik.values.avatar}
            placeholder="Identification Card Image (jpg)"
            onChange={(value) => formik.setFieldValue('avatar', value)}
            errors={formik.errors.avatar}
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
