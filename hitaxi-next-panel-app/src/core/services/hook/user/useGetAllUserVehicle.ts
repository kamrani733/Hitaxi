import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getUserVehicle } from "../../api/user/user-vehicle";
import { Vehicle } from "@/core/types/vehicle";

type ResponseType = Vehicle[];

export default function useGetAllUserVehicle() {
  const { id } = useParams();
  const userId = id ? id.toString() : "";

  const {
    data: vehicles,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<ResponseType>({
    queryKey: ["userVehicles"],
    queryFn: () => getUserVehicle({ userId }),
  });

  return { vehicles, isLoading, isError, error, isFetching };
}
