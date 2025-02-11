import { useMutation } from '@tanstack/react-query';
import { DeleteVehicle } from '../core/services/api/deleteVehicle';
import { VehicleDelete } from '../core/types/Vehicle.type';
import toast from 'react-hot-toast';

export function useDeleteVehicle() {
  const { mutate, mutateAsync, isPending, data, error } = useMutation({
    mutationFn: (vehicleObj: VehicleDelete) => DeleteVehicle(vehicleObj),
    onSuccess: () => {
      toast.success('Vehicle deleted successfully');
    },
    onError: (error) => {
      console.error("Error deleting vehicle:", error);
      toast.error("Failed to delete vehicle. Please try again.");
    },
  });
  isPending
    ? toast.loading('Delete Vahicle ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');
  return { mutate, mutateAsync, isPending, data, error };
}