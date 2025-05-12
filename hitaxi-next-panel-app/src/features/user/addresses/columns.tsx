"use client";

import { ColumnDef } from "@tanstack/react-table";
import ColumnAction from "./column-action";
import { Address } from "@/core/types/address";

export const columns: ColumnDef<Address>[] = [
  {
    accessorKey: "addressName",
    header: "Address Name",
  },
  {
    accessorKey: "addressDetail",
    header: "Address Detail",
    cell: ({ row }) => {
      const data = row.original;
      return <div className="text-gray-500">{data.addressDetail}</div>;
    },
  },
  {
    accessorKey: "lat",
    header: "Latitude",
  },
  {
    accessorKey: "lng",
    header: "Langitude",
    cell: ({ row }) => {
      const data = row.original;
      return <div className="text-gray-500">{data.lng}</div>;
    },
  },

  {
    id: "actions",
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
