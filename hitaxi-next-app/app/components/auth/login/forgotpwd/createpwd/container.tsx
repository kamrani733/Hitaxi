'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import PasswordInput from '@/app/components/forms/password-input';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useForgotPassword } from '@/app/core/services/hooks/auth/useForgotPassword';
import { getItem } from '@/app/core/utils/storage.service';
import { useTranslation } from 'react-i18next';

export default function Container() {
  const { t } = useTranslation(['auth']);
  const router = useRouter();
  const { User, isLoading, error } = useGetUser();
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { SetNewPassword: mutate } = useForgotPassword();

  const formik = useFormik({
    initialValues: {
      password1: '',
      password2: '',
    },
    validationSchema: Yup.object().shape({
      password1: Yup.string().min(8, t('validation.passwordLength')).required(t('validation.passwordRequired')),
      password2: Yup.string()
        .min(8, t('validation.passwordLength'))
        .oneOf([Yup.ref('password1')], t('validation.passwordsMatch'))
        .required(t('validation.passwordRequired')),
    }),
    onSubmit: (values) => handleError(values),
  });

  const handleError = async (values: any) => {
    try {
      setErrorMessage(null);
      setSuccess(null);

      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setErrorMessage(t('errors.fixErrorsBeforeSubmit'));
        return;
      }

      if (values.password1 === values.password2) {
        const email = getItem('Forgot_Email');
        mutate({
          newPassword: values.password1,
          email: email,
        });
      } else {
        setErrorMessage(t('errors.passwordsDoNotMatch'));
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message || t('errors.failedToUpdatePassword'));
      setSuccess(null);
    }
  };

  const handleRememberMeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(event.target.checked);
  };

  return (
    <div className="w-full flex flex-col flex-grow ">
      <div className="flex flex-col items-center sm:space-y-10 m-6 sm:py-6 max-w-screen-sm ">
        <Image alt="Forgot_PWD" src="/img/create_pwd.png" height={250} width={275} />
      </div>

      <form className="flex flex-col items-center justify-center space-y-5" onSubmit={formik.handleSubmit}>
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
            {t('general.rememberMe')}
          </label>
        </div>

        <div className="flex flex-row items-center justify-center w-full">
          <div className="flex flex-col w-full">
            <button type="submit" className="primary-btn">
              {t('general.continue')}
            </button>
          </div>
        </div>

        {error && <div className="text-red-500">{errorMessage}</div>}
        {success && <div className="text-green-500">{success}</div>}
      </form>
    </div>
  );
}
