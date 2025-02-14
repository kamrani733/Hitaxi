import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateVehicle } from '../../api/vehicle/create-vehicle';
import { VehicleInput } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useCreateVehicle() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending, data, error } = useMutation({
    mutationFn: (vehicleObj: VehicleInput) => CreateVehicle(vehicleObj),
    onSuccess: () => {
      toast.success('Vahicle added successfully');
      router.push('/profile/vehicle');
      queryClient.invalidateQueries({ queryKey: ['vehicle'] });
    },
    onError: (error) => {
      console.error('Error creating vehicle:', error);
    },
  });
  isPending ? toast.loading('Creating Vahicle ...', { id: 'LoadingToastCreate' }) : toast.dismiss('LoadingToastCreate');
  return { mutate, isPending, data, error };
}
