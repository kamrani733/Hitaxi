import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'next/navigation';
import { Trip } from '@/core/types/trip';
import { getTrips } from '../../api/trip/trips';

type ResponseType = {
  trips: Trip[];
  totaltrips: number;
};

export default function useGetAllTrips() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const perPage = Number(searchParams.get('perPage')) || 8;
  const StatusFilter = searchParams.get('status');
  const TypeFilter = searchParams.get('type');
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');
  const { id } = useParams();
  const userId = id as string;
  const { data, isLoading, isError, error, isFetching } = useQuery<ResponseType>({
    queryKey: ['trips', page, perPage, StatusFilter, TypeFilter, startDate, endDate, userId],
    queryFn: () => getTrips({ page, perPage, StatusFilter, TypeFilter, endDate, startDate, userId }),
  });

  const totalTrips = data?.totaltrips;
  const trips = data?.trips;

  return { trips, totalTrips, isLoading, isError, error, isFetching };
}
