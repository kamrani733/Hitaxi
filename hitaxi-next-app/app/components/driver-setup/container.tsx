'use client';

import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import TextInput from '@/app/components/forms/text-input';
import UploadFile from '@/app/components/forms/upload-file';
import { useCreateDriverProfile } from '@/app/core/services/hooks/driver/useDriver';

export default function Container() {
  const { mutate } = useCreateDriverProfile();

  const formik = useFormik({
    initialValues: {
      LicenseNumber: '',
      LicenseImg: '',
    },
    validationSchema: Yup.object().shape({
      LicenseNumber: Yup.string().required(),
      LicenseImg: Yup.string(),
    }),
    onSubmit: async (values) => {
      try {
        mutate({
          LicenseNumber: values.LicenseNumber,
          LicenseImgUrl: values.LicenseImg,
        });
      } catch (error) {
        console.error('Create Profile Driver failed:', error);
      }
    },
  });

  return (
    <div className="flex flex-col items-center py-5 sm:py-10 h-full">
      <form className="flex flex-col items-center justify-between space-y-10 w-full" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col space-y-5 w-full">
          <TextInput
            className="w-full"
            name="LicenseNumber"
            placeholder="License Number"
            value={formik.values.LicenseNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.LicenseNumber}
          />
          <UploadFile
            name="LicenseImg"
            value={formik.values.LicenseImg}
            placeholder="Licence Card Image (jpg)"
            onChange={(value) => formik.setFieldValue('LicenseImg', value)}
            errors={formik.errors.LicenseImg}
          />
          <UploadFile
            name="LicenseImg"
            value={formik.values.LicenseImg}
            placeholder="Identification Card Image (jpg)"
            onChange={(value) => formik.setFieldValue('LicenseImg', value)}
            errors={formik.errors.LicenseImg}
          />
        </div>

        <div className="flex flex-row items-center justify-center w-full">
          <button
            type="submit"
            className="bg-yellow-500 w-full hover:bg-yellow-700 rounded-full text-black font-semibold py-4 px-8 justify-center font-urbanist text-base"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
