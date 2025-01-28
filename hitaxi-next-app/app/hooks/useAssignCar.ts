import { useMutation } from '@tanstack/react-query';
import { CarToTripType } from '../core/types/CarToTrip.type';
import { AssignCar } from '../core/services/api/assign-car';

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
