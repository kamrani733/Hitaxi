"use client";

import { DataTable } from "@/components/ui/data-table";
import React from "react";
import { UsersColumns } from "./columns";
import useGetAllUsers from "@/core/services/hook/user/useGetAllUsers";
import SimplePagination from "./pagination";
import { Header } from "./header";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function UserTable() {
  const { users, totalUsers, isLoading } = useGetAllUsers();
  const searchParams = useSearchParams();
  const perPage = Number(searchParams.get("perPage")) || 8;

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
      ) : users && users.length >= 1 ? (
        <DataTable columns={UsersColumns} data={users} />
      ) : (
        <h1 className="text-center mt-20">There is not Match User</h1>
      )}

      <div className="mt-10">
        {totalUsers != 0 && totalUsers && (
          <SimplePagination totalItems={totalUsers} perPage={perPage} />
        )}
      </div>
    </div>
  );
}
