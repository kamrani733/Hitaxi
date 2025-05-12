"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { PolicyColumns, handlePolicyRowClick } from "./columns";
import SimplePagination from "../trips/pagination";
import { Header } from "./header";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPolicies from "@/core/services/hook/policy/useGetAllPolicies";
import { useSearchParams, useRouter } from "next/navigation";
import { Policy } from "@/core/types/policy";

export default function PolicyTable() {
  const { policies, totalPolicies, isLoading, isError, error } = useGetAllPolicies();
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchTerm = searchParams.get("search") || "";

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
      <div>
        <Header searchTerm={searchTerm} />
        <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
          Error loading policies: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header searchTerm={searchTerm} />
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
            onRowClick={(row) => handlePolicyRowClick(row.original, router)}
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

      {/* <div className="mt-10">
        {displayCount > 0 && (
          <SimplePagination totalItems={displayCount} perPage={8} />
        )}
      </div> */}
    </div>
  );
}
