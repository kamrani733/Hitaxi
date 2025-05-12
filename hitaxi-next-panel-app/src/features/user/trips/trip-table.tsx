"use client";

import { DataTable } from "@/components/ui/data-table";
import React from "react";
import { ClientColumns, DriverColumns } from "./columns";
import { Header } from "./header";
import { useParams, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetUser from "@/core/services/hook/user/useGetUser";
import useGetAllUserTrips from "@/core/services/hook/user/useGetAllUserTrips";
import CustomPagination from "@/components/partials/components/custom-pagination";
import { useQueryClient } from "@tanstack/react-query";
import { getUserTrips } from "@/core/services/api/user/user-trips";

export default function TripTable() {
  const searchParams = useSearchParams();
  const perPage = Number(searchParams.get("perPage")) || 8;

  const { id } = useParams();
  const { user, isLoading: loadingUser } = useGetUser({ userId: id as string });
  const { trips, totalTrips, isLoading, isFetching } = useGetAllUserTrips();

  // Prefetch For Pagination :
  const queryClient = useQueryClient();
  const statusFilter = searchParams.get("status");
  const prefetchPage = async (page: number) => {
    if (totalTrips && page >= 1 && page <= Math.ceil(totalTrips / perPage)) {
      await queryClient.prefetchQuery({
        queryKey: ["userTrips", page, perPage, statusFilter],
        queryFn: () =>
          getUserTrips({
            page: Number(page),
            perPage: Number(perPage),
            status: statusFilter,
            userId: id ? id.toString() : "",
          }),
      });
    }
  };

  return (
    <div>
      <Header />
      {isLoading || isFetching || loadingUser ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : trips && trips.length >= 1 ? (
        <DataTable
          columns={user?.isDriver ? DriverColumns : ClientColumns}
          data={trips}
        />
      ) : (
        <h1 className="text-center mt-20">There is not Match Trip</h1>
      )}

      <div className="mt-10">
        {totalTrips != 0 && totalTrips && (
          <CustomPagination
            totalItems={totalTrips}
            perPage={perPage}
            prefetchPage={prefetchPage}
          />
        )}
      </div>
    </div>
  );
}
