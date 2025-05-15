"use client";

import { ColumnDef } from "@tanstack/react-table";
import ColumnAction from "./column-action";
import { Vehicle } from "@/core/types/vehicle";
import AvatarImg from "@/components/ui/avatar-img";
import { isValidUrl } from "@/config/validation";

export const VehcileTypeObj: { [key: number]: string } = {
  0: "Sedan",
  1: "SUV",
  2: "Truck",
  3: "Van",
  4: "Other Types",
};

const baseClassName =
  "rounded-lg w-full px-3 py-1 text-center max-w-[100px] mx-auto";
export const StatusObj: { [key: number]: React.ReactNode } = {
  0: <h1 className={baseClassName + " bg-green-800 text-white "}>Active</h1>,
  1: <h1 className={baseClassName + " bg-orange-500 text-white"}>InRepair</h1>,
  2: <h1 className={baseClassName + " bg-red-700 text-white"}>InActive</h1>,
};

export const columns: ColumnDef<Vehicle>[] = [
  {
    accessorKey: "model",
    header: "Car Model",
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="flex gap-3 items-center">
          <AvatarImg
            width={40}
            height={40}
            src={
              data.vehicleImgUrl && isValidUrl(data.vehicleImgUrl)
                ? data.vehicleImgUrl
                : "/svg/users/avatar.svg"
            }
          />

          <h2 className="text-[16px]">{data.model}</h2>
        </div>
      );
    },
  },
  {
    accessorKey: "plateNum",
    header: "Plate Number",
    cell: ({ row }) => {
      const data = row.original;
      return <div className="text-gray-500">{data.plateNum}</div>;
    },
  },
  {
    accessorKey: "status",
    header: () => <h1 className="text-center">Car Status</h1>,
    cell: ({ row }) => {
      const data = row.original;
      return <>{StatusObj[data.status]}</>;
    },
  },
  {
    accessorKey: "vehicleType",
    header: () => <h1 className="text-center">Vehicle Type</h1>,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="text-gray-500">
          <h1 className="text-center">{VehcileTypeObj[data.vehicleType]}</h1>
        </div>
      );
    },
  },
  {
    accessorKey: "numTrip",
    header: () => {
      return <h1 className="text-center">Trip Numbers</h1>;
    },
    cell: ({ row }) => {
      const data = row.original;
      return <div className="text-gray-500 text-center">{data.numTrip}</div>;
    },
  },

  {
    id: "actions",
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
