import * as React from "react";
import { PerPageSelect } from "./page-size-selector";
import { StatusFilterSelect } from "./status-select";
import { TypeFilterSelect } from "./type-select";
import { DateRangePicker } from "./date-range";
import useGetAllTrips from "@/core/services/hook/trips/useGetAllTrips";
import { Skeleton } from "@/components/ui/skeleton";

export function Header() {
  const { totalTrips, isLoading } = useGetAllTrips();

  return (
    <div className="flex justify-between items-center">
      <div className="flex mb-0 gap-5">
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Show Per Page</h1>
          <PerPageSelect />
        </div>
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Filter By Trip Status</h1>
          <StatusFilterSelect />
        </div>
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Filter By Trip Type</h1>
          <TypeFilterSelect />
        </div>
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Filter By Trip Type</h1>
          <DateRangePicker />
        </div>
      </div>
      {isLoading ? (
        <Skeleton className="h-10 w-20 rounded-md bg-gray-200" />
      ) : (
        <div className="flex text-[14px] font-normal items-center gap-1">
          <span className="font-bold">{totalTrips} </span>
          Resualts
        </div>
      )}
    </div>
  );
}
