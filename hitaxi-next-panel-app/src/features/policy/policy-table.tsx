"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { PolicyColumns, handlePolicyRowClick } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPolicies from "@/core/services/hook/policy/useGetAllPolicies";
import { useRouter } from "next/navigation";
import { Policy } from "@/core/types/policy";

interface PolicyTableProps {
  searchTerm: string;
}

export default function PolicyTable({ searchTerm }: PolicyTableProps) {
  const { policies, totalPolicies, isLoading, isError, error } = useGetAllPolicies();
  const router = useRouter();

  // Filter policies based on search term
  const filteredPolicies = useMemo(() => {
    if (!searchTerm || !policies) return policies;
    
    const term = searchTerm.toLowerCase();
    return policies.filter((policy: Policy) => 
      policy.title.toLowerCase().includes(term) || 
      policy.text.toLowerCase().includes(term)
    );
  }, [policies, searchTerm]);

  const displayCount = filteredPolicies?.length || 0;
  const totalCount = policies?.length || 0;

  useEffect(() => {
    if (policies) {
      console.log("Policies data:", policies);
    }
  }, [policies]);

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading policies: {error?.message || "Unknown error"}
      </div>
    );
  }

  const handleRowClick = (row: any) => {
    // Check if the click target is part of the dropdown menu
    const isDropdownClick = (event: any) => {
      const target = event.target as HTMLElement;
      return target.closest('[role="menuitem"]') || target.closest('button');
    };

    return (event: React.MouseEvent) => {
      if (!isDropdownClick(event)) {
        handlePolicyRowClick(row.original, router);
      }
    };
  };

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
      ) : Array.isArray(filteredPolicies) && filteredPolicies.length > 0 ? (
        <>
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {displayCount} of {totalCount} policies matching "{searchTerm}"
            </div>
          )}
          <DataTable 
            columns={PolicyColumns} 
            data={filteredPolicies} 
            onRowClick={handleRowClick}
          />
        </>
      ) : (
        <div className="text-center mt-20">
          {searchTerm ? (
            <div>
              <h1 className="text-xl font-medium">No matching policies found</h1>
              <p className="text-muted-foreground mt-2">
                No policies match your search for "{searchTerm}"
              </p>
            </div>
          ) : (
            <h1 className="text-xl font-medium">No Policies Found</h1>
          )}
        </div>
      )}
    </div>
  );
}
