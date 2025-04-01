import { useMutation } from '@tanstack/react-query';
import { UploadProfileImage } from '../../api/profile/upload-profile';
import toast from 'react-hot-toast';

export function useUploadProfile() {
  const { mutate, isSuccess, isError } = useMutation({
    mutationFn: (formData: FormData) => UploadProfileImage(formData),
    onSuccess: () => {
      toast.success('Image uploaded successfully');
    },
    onError: (error) => {
      toast.error('Image uploaded failed');
      throw error;
    },
  });

  return { mutate, isSuccess, isError };
}
