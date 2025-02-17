import { useMutation } from '@tanstack/react-query';
import { CarToTripType } from '@/app/core/types/CarToTrip.type';
import { AssignCar } from '../../api/trip/assign-car';

export function useAssignCar() {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (CarObj: CarToTripType) => AssignCar(CarObj),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data, isSuccess };
}
