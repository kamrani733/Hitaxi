"use client";

import AvatarImg from "@/components/ui/avatar-img";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isValidUrl } from "@/config/validation";
import { User } from "@/core/types/user";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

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
    accessorKey: "id",
    header: "User Id",
  },
  {
    header: "Role",
    cell: ({ row }) => {
      const data = row.original;

      return (
        <h1 className="text-gray-500">{data.isDriver ? "Driver" : "Client"}</h1>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              Copy User ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Detail</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
