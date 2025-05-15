"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Trip } from "@/core/types/trip";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { parseISO, format } from "date-fns";
import { StatusObj } from "./header/status-obj";
import ColumnAction from "./column-action";
import Link from "next/link";

function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMMM d, yyyy, h:mm a");
  } catch (error) {
    console.log(error);
    return "Invalid Date";
  }
}

export const TripsColumns: ColumnDef<Trip>[] = [
  {
    accessorKey: "driverName",
    header: "Driver",
    cell: ({ row }) => {
      const data = row.original;

      if (data.driverName === "") {
        return <h1 className="text-gray-500">---------------</h1>;
      } else
        return (
          <Link
            href={`/users/${data.driverId}`}
            className="cursor-pointer hover:scale-105 transition-all"
          >
            {data.driverName === " " ? "---------------" : data.driverName}
          </Link>
        );
    },
  },
  {
    accessorKey: "userName",
    header: "Client",
    cell: ({ row }) => {
      const data = row.original;
      if (data.userName === "") {
        return <h1 className="text-gray-500">---------------</h1>;
      } else
        return (
          <Link
            href={`/users/${data.userId}`}
            className="cursor-pointer hover:scale-105 transition-all"
          >
            {data.userName === " " ? "---------------" : data.userName}
          </Link>
        );
    },
  },
  {
    accessorKey: "pickupLocation",
    header: () => {
      return <h1 className="">Origin</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <p className="truncate text-sm font-medium w-[200px] text-gray-500 cursor-pointer hover:text-black transition-all">
                  {data.pickupLocation}
                </p>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-[300px]">{data.pickupLocation}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      );
    },
  },
  {
    accessorKey: "dropoffLocation",
    header: () => {
      return <h1 className="">Destination</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <p className="truncate text-sm font-medium w-[200px] text-gray-500 cursor-pointer hover:text-black transition-all">
                  {data.dropoffLocation}
                </p>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-[300px]">{data.dropoffLocation}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      );
    },
  },
  {
    accessorKey: "distance",
    header: () => {
      return <h1 className="text-center">Distance (km)</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return <h1 className="text-gray-500 text-center">{data.distance}</h1>;
    },
  },
  {
    accessorKey: "status",
    header: () => {
      return <h1 className="flex justify-center">Status</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="flex justify-center">{StatusObj[data.status]}</div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: () => {
      return <h1 className="text-center">Creation Date</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return (
        <h1 className="text-gray-500 text-center">
          {formatDate(data.createdAt)}
        </h1>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
