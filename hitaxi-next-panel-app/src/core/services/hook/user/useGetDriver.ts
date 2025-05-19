import { useQuery } from "@tanstack/react-query";
import { Driver } from "@/core/types/driver";
import { getDriver } from "../../api/user/get-driver";

export default function useGetDriver({ id }: { id: string }) {
  const {
    data: driver,
    isLoading,
    isError,
    error,
  } = useQuery<Driver>({
    queryKey: ["driver", id],
    queryFn: () => getDriver(id),
  });

  return { driver, isLoading, isError, error };
}
