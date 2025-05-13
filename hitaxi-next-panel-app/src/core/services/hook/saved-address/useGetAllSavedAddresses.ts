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
  // Use state to track the current search parameters
  const [queryParams, setQueryParams] = useState({
    userId,
    searchTerm
  });

  // Update query params when props change
  useEffect(() => {
    setQueryParams({
      userId,
      searchTerm
    });
  }, [userId, searchTerm]);

  const { data, isLoading, isError, error, refetch } = useQuery<SavedAddress[]>({
    queryKey: ["savedAddresses", queryParams],
    queryFn: () => getSavedAddresses(queryParams),
  });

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