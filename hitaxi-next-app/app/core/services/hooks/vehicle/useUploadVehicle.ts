import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { UploadVehicleImage } from '../../api/vehicle/upload-vehicle';

export function useUploadVehicle() {
  const { mutate, isSuccess, isError, isPending } = useMutation({
    mutationFn: ({ formData, id }: { formData: FormData; id: string }) => UploadVehicleImage(formData, id),
    onError: (error) => {
      toast.error('Image uploaded failed');
      throw error;
    },
  });

  isPending ? toast.loading('Uploading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isSuccess, isError };
}
