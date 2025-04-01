import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { UploadLicence } from '../../api/driver/upload-licence';

export function useUploadLicence() {
  const { mutate, isSuccess, isError, isPending, data } = useMutation({
    mutationFn: (formData: FormData) => UploadLicence(formData),
    onSuccess: () => {
      toast.success('File uploaded successfully');
    },
    onError: (error) => {
      toast.error('File uploaded failed');
      throw error;
    },
  });

  isPending ? toast.loading('Uploading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isSuccess, isError, data };
}
