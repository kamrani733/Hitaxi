import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { UploadVehicleImage } from '../../api/vehicle/upload-vehicle';

export function useUploadVehicle() {
  const { mutate, isSuccess, isError } = useMutation({
    mutationFn: ({ formData, id }: { formData: FormData; id: string }) => UploadVehicleImage(formData, id),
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
