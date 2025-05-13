import { useQuery } from "@tanstack/react-query";
import { getSavedAddresses } from "../../api/saved-address/savedAddresses";
import { SavedAddress } from "@/core/types/savedAddress";
import { useState, useEffect } from "react";

export default function useGetAllSavedAddresses({ 
  userId,
  searchTerm
}: { 
  userId?: string;
  searchTerm?: string;
} = {}) {
  const { data, isLoading, isError, error, refetch } = useQuery<SavedAddress[]>({
    queryKey: ["savedAddresses", { userId, searchTerm }],
    queryFn: () => getSavedAddresses({ userId, searchTerm }),
    enabled: true,
  });

  // Log for debugging
  useEffect(() => {
    console.log("Search parameters changed:", { userId, searchTerm });
  }, [userId, searchTerm]);

  const savedAddresses = data || [];
  const totalSavedAddresses = savedAddresses.length;

  return { 
    savedAddresses, 
    totalSavedAddresses, 
    isLoading, 
    isError, 
    error,
    refetch
  };
} 