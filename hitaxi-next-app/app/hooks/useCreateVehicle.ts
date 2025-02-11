import { useMutation } from '@tanstack/react-query';
import { CreateVehicle } from '../core/services/api/create-vehicle';
import { VehicleInput } from '../core/types/Vehicle.type';
import toast from 'react-hot-toast';

export function useCreateVehicle(p0: { onSuccess: () => void; }) {
  const { mutate, isPending, data, error } = useMutation({
    mutationFn: (vehicleObj: VehicleInput) => CreateVehicle(vehicleObj),
    onSuccess: () => {
        toast.success('Address added successfully');   
      },
    onError: (error) => {
       console.error("Error creating vehicle:", error);
    },
  });
  isPending
    ? toast.loading('Creating Vahicle ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');
  return { mutate, isPending, data, error };
}
