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
    cell: ({ row }) => {
      const data = row.original;
      return <div>{Number(data.lat).toFixed(4)}</div>;
    },
  },
  {
    accessorKey: "lng",
    header: "Langitude",
    cell: ({ row }) => {
      const data = row.original;
      return <div>{Number(data.lng).toFixed(4)}</div>;
    },
  },

  {
    id: "actions",
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
