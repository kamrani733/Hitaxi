import { useQuery } from "@tanstack/react-query";
import { getSavedAddresses } from "../../api/saved-address/savedAddresses";
import { SavedAddress } from "@/core/types/savedAddress";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface SavedAddressResponse {
  totalCount: number;
  addresses: SavedAddress[];
}

export default function useGetAllSavedAddresses({ 
  userId,
  searchTerm,
  perPage: perPageOption
}: { 
  userId?: string;
  searchTerm?: string;
  perPage?: number;
} = {}) {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = perPageOption || Number(searchParams.get("perPage")) || 10;

  const { data, isLoading, isError, error, refetch } = useQuery<SavedAddressResponse>({
    queryKey: ["savedAddresses", { userId, searchTerm, page, perPage }],
    queryFn: () => getSavedAddresses({ userId, searchTerm, page, perPage }),
    enabled: true,
  });

  // Log for debugging
  useEffect(() => {
    console.log("Search parameters changed:", { userId, searchTerm, page, perPage });
  }, [userId, searchTerm, page, perPage]);

  const savedAddresses = data?.addresses || [];
  const totalSavedAddresses = data?.totalCount || 0;

  return { 
    savedAddresses, 
    totalSavedAddresses, 
    isLoading, 
    isError, 
    error,
    refetch,
    currentPage: page,
    perPage
  };
} 