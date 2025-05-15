import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import { getUserTrips } from "../../api/user/user-trips";
import { Trip } from "@/core/types/trip";

type ResponseType = {
  trips: Trip[];
  totalCount: number;
};

export default function useGetAllUserTrips() {
  const searchParams = useSearchParams();
  const { id } = useParams();
  const userId = id ? id.toString() : "";
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;
  const status = searchParams.get("status");

  const { data, isLoading, isError, error, isFetching } =
    useQuery<ResponseType>({
      queryKey: ["userTrips", page, perPage, status],
      queryFn: () => getUserTrips({ page, perPage, status, userId }),
    });

  const totalTrips = data?.totalCount;
  const trips = data?.trips;

  return { trips, totalTrips, isLoading, isError, error, isFetching };
}
