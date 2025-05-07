"use client";

import AvatarImg from "@/components/ui/avatar-img";
import { isValidUrl } from "@/config/validation";
import { User } from "@/core/types/user";
import { ColumnDef } from "@tanstack/react-table";
import DeleteUserCell from "./delete-user-cell";

export const UsersColumns: ColumnDef<User>[] = [
  {
    accessorKey: "fullName",
    header: () => <h1 className="pl-12">Full Name</h1>,
    cell: ({ row }) => {
      const data = row.original;

      return (
        <div className="flex gap-3 items-center">
          {data.profileImageUrl && isValidUrl(data.profileImageUrl) ? (
            <AvatarImg width={40} height={40} src={data.profileImageUrl} />
          ) : (
            <span className="bg-gray-300 size-10 block rounded-full" />
          )}
          {data.fullName !== " " ? (
            <h2 className="text-[16px]">{data.fullName}</h2>
          ) : (
            <>----------------</>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
    cell: ({ row }) => {
      const data = row.original;

      return (
        <div>
          {data.phoneNumber !== "" ? (
            <h2 className="text-[14px]">{data.phoneNumber}</h2>
          ) : (
            <>----------------</>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "userName",
    header: "User Name",
  },
  {
    header: "Role",
    cell: ({ row }) => {
      const data = row.original;

      return (
        <h1 className="text-gray-500">
          {data.isCustomerService
            ? "CustomerService"
            : data.isDriver
            ? "Driver"
            : "client"}
        </h1>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <DeleteUserCell row={row} />,
  },
];
