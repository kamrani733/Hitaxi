import { useQuery } from "@tanstack/react-query";
import { getSavedAddressById } from "../../api/saved-address/savedAddresses";
import { SavedAddress } from "@/core/types/savedAddress";

export default function useGetSavedAddress({ addressId }: { addressId: string }) {
  const { data, isLoading, isError, error } = useQuery<SavedAddress>({
    queryKey: ["savedAddress", addressId],
    queryFn: () => getSavedAddressById(addressId),
  });

  const savedAddress = data;

  return { savedAddress, isLoading, isError, error };
} 