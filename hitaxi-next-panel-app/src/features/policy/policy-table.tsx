"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect } from "react";
import { PolicyColumns } from "./columns";
import SimplePagination from "../trips/pagination";
import { Header } from "./header";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPolicies from "@/core/services/hook/policy/useGetAllPolicies";

export default function PolicyTable() {
  const { policies, totalPolicies, isLoading, isError, error } = useGetAllPolicies();

  useEffect(() => {
    if (policies) {
      console.log("Policies data:", policies);
    }
  }, [policies]);

  if (isError) {
    return (
      <div>
        <Header />
        <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
          Error loading policies: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : Array.isArray(policies) && policies.length > 0 ? (
        <DataTable columns={PolicyColumns} data={policies} />
      ) : (
        <h1 className="text-center mt-20">
          No Policies Found
          {Array.isArray(policies) ? ` (Found ${policies.length} policies)` : " (Data is not an array)"}
        </h1>
      )}

      <div className="mt-10">
        {totalPolicies > 0 && (
          <SimplePagination totalItems={totalPolicies} perPage={8} />
        )}
      </div>
    </div>
  );
}
