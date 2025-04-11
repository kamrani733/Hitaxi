import { useMutation } from '@tanstack/react-query';
import { UploadProfileImage } from '../../api/profile/upload-profile';
import toast from 'react-hot-toast';

export function useUploadProfile() {
  const { mutate, isSuccess, isError, isPending } = useMutation({
    mutationFn: (formData: FormData) => UploadProfileImage(formData),
    onError: (error) => {
      toast.error('Image uploaded failed');
      throw error;
    },
  });

  isPending ? toast.loading('Uploading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isSuccess, isError };
}
