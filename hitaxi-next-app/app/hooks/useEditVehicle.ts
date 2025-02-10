import { useMutation } from '@tanstack/react-query';
import { EditVehicle } from '../core/services/api/edit-vehicle';
import { VehicleInput } from '../core/types/Vehicle.type';
import toast from 'react-hot-toast';

export function useEditVehicle(p0: { onSuccess: () => void; }) {
  const { mutate, isPending, data, error } = useMutation({
    mutationFn: (vehicleObj: VehicleInput) => EditVehicle(vehicleObj),
    onSuccess: () => {
        toast.success('Address added successfully');   
      },
    onError: (error) => {
       console.error("Error creating vehicle:", error);
    },
  });

  return { mutate, isPending, data, error };
}
