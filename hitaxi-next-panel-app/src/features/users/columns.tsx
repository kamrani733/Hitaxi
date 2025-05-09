"use client";

import AvatarImg from "@/components/ui/avatar-img";
import { isValidUrl } from "@/config/validation";
import { User } from "@/core/types/user";
import { ColumnDef } from "@tanstack/react-table";
import DeleteUserCell from "./delete-user-cell";
import Link from "next/link";
import ColumnAction from "./column-action";

export const UsersColumns: ColumnDef<User>[] = [
  {
    accessorKey: "fullName",
    header: () => <h1 className="pl-12">Full Name</h1>,
    cell: ({ row }) => {
      const data = row.original;

      return (
        <Link href={`/users/${data.id}`} className="flex gap-3 items-center">
          <div className="flex gap-3 items-center">
            <AvatarImg
              width={40}
              height={40}
              src={
                data.profileImageUrl && isValidUrl(data.profileImageUrl)
                  ? data.profileImageUrl
                  : "/svg/users/avatar.svg"
              }
            />

            {data.fullName !== " " ? (
              <h2 className="text-[16px]">{data.fullName}</h2>
            ) : (
              <>----------------</>
            )}
          </div>
        </Link>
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
    accessorKey: "id",
    header: "User Id",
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
    cell: ({ row }) => <ColumnAction row={row} />,
  },
];
