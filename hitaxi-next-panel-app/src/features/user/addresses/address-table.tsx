"use client";

import { DataTable } from "@/components/ui/data-table";
import React from "react";
import { columns } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllUserAddress from "@/core/services/hook/user/useGetAllUserAddress";

export default function AddressTable() {
  const { addresses, isLoading, isFetching } = useGetAllUserAddress();

  return (
    <div>
      {isLoading || isFetching ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : addresses && addresses.length >= 1 ? (
        <DataTable columns={columns} data={addresses} />
      ) : (
        <h1 className="text-center mt-20">There is no Address</h1>
      )}
    </div>
  );
}
