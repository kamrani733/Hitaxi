import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditVehicle } from '../../api/vehicle/edit-vehicle';
import { VehicleInput } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useEditVehicle() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isPending, data, error } = useMutation({
    mutationFn: ({ vehicleObj, vehicleId }: { vehicleObj: VehicleInput; vehicleId: string }) =>
      EditVehicle(vehicleObj, vehicleId),
    onSuccess: () => {
      toast.success('Vehicle updated successfully');
      router.push('/profile/vehicle');
      queryClient.invalidateQueries({ queryKey: ['vehicle'] });
    },
    onError: (error) => {
      console.error('Error updating vehicle:', error);
      toast.error('Failed to update vehicle. User can only have 1 active vehicle');
    },
  });
  isPending ? toast.loading('Editing Vahicle ...', { id: 'LoadingToastEdit' }) : toast.dismiss('LoadingToastEdit');
  return { mutate, isPending, data, error };
}
