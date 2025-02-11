import { useMutation } from '@tanstack/react-query';
import { EditVehicle } from '../core/services/api/edit-vehicle';
import { VehicleInput } from '../core/types/Vehicle.type';
import toast from 'react-hot-toast';

export function useEditVehicle({ onSuccess }: { onSuccess: () => void }) {
  const { mutate, isPending, data, error } = useMutation({
    mutationFn: ({ vehicleObj, vehicleId }: { vehicleObj: VehicleInput; vehicleId: string }) =>
      EditVehicle(vehicleObj, vehicleId),
    onSuccess: () => {
      toast.success('Vehicle updated successfully');
      onSuccess();
    },
    onError: (error) => {
      console.error('Error updating vehicle:', error);
      toast.error('Failed to update vehicle');
    },
  });
  isPending
    ? toast.loading('Editing Vahicle ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');
  return { mutate, isPending, data, error };
}