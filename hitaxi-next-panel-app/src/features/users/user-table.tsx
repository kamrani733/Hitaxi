"use client";

import { DataTable } from "@/components/ui/data-table";
import React from "react";
import { UsersColumns } from "./columns";
import useGetAllUsers from "@/core/services/hook/user/useGetAllUsers";
import { Header } from "./header";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import CustomPagination from "@/components/partials/components/custom-pagination";
import { useQueryClient } from "@tanstack/react-query";
import { getUsers } from "@/core/services/api/user/users";

export default function UserTable() {
  const { users, totalUsers, isLoading } = useGetAllUsers();
  const searchParams = useSearchParams();
  const perPage = Number(searchParams.get("perPage")) || 8;

  // Prefech For Pagination
  const queryClient = useQueryClient();
  const roleFilter = searchParams.get("roleFilter");
  const searchTerm = searchParams.get("searchTerm");
  const prefetchPage = async (page: number) => {
    if (totalUsers && page >= 1 && page <= Math.ceil(totalUsers / perPage)) {
      await queryClient.prefetchQuery({
        queryKey: ["users", page, perPage, roleFilter, searchTerm],
        queryFn: () =>
          getUsers({
            page: Number(page),
            perPage: Number(perPage),
            roleFilter,
            searchTerm,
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
      ) : users && users.length >= 1 ? (
        <DataTable columns={UsersColumns} data={users} />
      ) : (
        <h1 className="text-center mt-20">There is not Match User</h1>
      )}

      <div className="mt-10">
        {totalUsers != 0 && totalUsers && (
          <CustomPagination
            prefetchPage={prefetchPage}
            totalItems={totalUsers}
            perPage={perPage}
          />
        )}
      </div>
    </div>
  );
}
