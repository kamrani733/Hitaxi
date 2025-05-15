"use client";

import { DataTable } from "@/components/ui/data-table";
import React from "react";
import { TripsColumns } from "./columns";
import { Header } from "./header";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllTrips from "@/core/services/hook/trips/useGetAllTrips";
import CustomPagination from "@/components/partials/components/custom-pagination";
import { useQueryClient } from "@tanstack/react-query";
import { getTrips } from "@/core/services/api/trip/trips";

export default function TripTable() {
  const { trips, totalTrips, isLoading } = useGetAllTrips();
  const searchParams = useSearchParams();
  const perPage = Number(searchParams.get("perPage")) || 8;

  //prefetch for Pagination
  const queryClient = useQueryClient();
  const statusFilter = searchParams.get("status");
  const typeFilter = searchParams.get("type");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const prefetchPage = async (page: number) => {
    if (totalTrips && page >= 1 && page <= Math.ceil(totalTrips / perPage)) {
      await queryClient.prefetchQuery({
        queryKey: [
          "trips",
          page,
          perPage,
          statusFilter,
          typeFilter,
          startDate,
          endDate,
        ],
        queryFn: () =>
          getTrips({
            page: Number(page),
            perPage: Number(perPage),
            StatusFilter: statusFilter,
            TypeFilter: typeFilter,
            startDate: startDate,
            endDate: endDate,
          }),
      });
    }
  };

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
      ) : trips && trips.length >= 1 ? (
        <DataTable columns={TripsColumns} data={trips} />
      ) : (
        <h1 className="text-center mt-20">There is not Match Trip</h1>
      )}

      <div className="mt-10">
        {totalTrips != 0 && totalTrips && (
          <CustomPagination
            prefetchPage={prefetchPage}
            totalItems={totalTrips}
            perPage={perPage}
          />
        )}
      </div>
    </div>
  );
}
