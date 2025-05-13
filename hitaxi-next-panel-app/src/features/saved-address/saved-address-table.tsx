"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { SavedAddressColumns, handleSavedAddressRowClick } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllSavedAddresses from "@/core/services/hook/saved-address/useGetAllSavedAddresses";
import { useRouter } from "next/navigation";
import { SavedAddress } from "@/core/types/savedAddress";

interface SavedAddressTableProps {
  searchTerm: string;
  userId?: string;
}

export default function SavedAddressTable({ searchTerm, userId }: SavedAddressTableProps) {
  const { 
    savedAddresses, 
    totalSavedAddresses, 
    isLoading, 
    isError, 
    error 
  } = useGetAllSavedAddresses({ 
    searchTerm, 
    userId 
  });
  
  const router = useRouter();

  // Filter addresses based on search term client-side (additional to server filtering)
  const filteredAddresses = useMemo(() => {
    if (!searchTerm || !savedAddresses) return savedAddresses;
    
    const term = searchTerm.toLowerCase();
    return savedAddresses.filter((address: SavedAddress) => 
      address.addressName.toLowerCase().includes(term) || 
      address.addressDetail.toLowerCase().includes(term)
    );
  }, [savedAddresses, searchTerm]);

  const displayCount = filteredAddresses?.length || 0;
  const totalCount = savedAddresses?.length || 0;

  useEffect(() => {
    if (savedAddresses) {
      console.log("Saved addresses data:", savedAddresses);
    }
  }, [savedAddresses]);

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading saved addresses: {error?.message || "Unknown error"}
      </div>
    );
  }

  return (
    <div>
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : Array.isArray(filteredAddresses) && filteredAddresses.length > 0 ? (
        <>
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {displayCount} of {totalCount} addresses matching "{searchTerm}"
            </div>
          )}
          <DataTable 
            columns={SavedAddressColumns} 
            data={filteredAddresses} 
            onRowClick={(row) => handleSavedAddressRowClick(row.original, router)}
          />
        </>
      ) : (
        <div className="text-center mt-20">
          {searchTerm ? (
            <div>
              <h1 className="text-xl font-medium">No matching addresses found</h1>
              <p className="text-muted-foreground mt-2">
                No addresses match your search for "{searchTerm}"
              </p>
            </div>
          ) : (
            <h1 className="text-xl font-medium">No Saved Addresses Found</h1>
          )}
        </div>
      )}
    </div>
  );
}