import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getUserAddress } from "../../api/user/user-address";
import { Address } from "@/core/types/address";

type ResponseType = Address[];

export default function useGetAllUserAddress() {
  const { id } = useParams();
  const userId = id ? id.toString() : "";

  const {
    data: addresses,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<ResponseType>({
    queryKey: ["userAddress"],
    queryFn: () => getUserAddress({ userId }),
  });

  return { addresses, isLoading, isError, error, isFetching };
}
