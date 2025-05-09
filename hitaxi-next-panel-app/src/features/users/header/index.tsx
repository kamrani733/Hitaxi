import * as React from "react";
import { PerPageSelect } from "./page-size-selector";
import { RoleFilterSelect } from "./role-select";
import { SearchInput } from "./search-input";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllUsers from "@/core/services/hook/user/useGetAllUsers";

export function Header() {
  const { totalUsers, isLoading } = useGetAllUsers();

  return (
    <div className="flex justify-between items-center">
      <div className="flex justify-start items-end mb-0 gap-5">
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Show Per Page</h1>
          <PerPageSelect />
        </div>
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Filter By Role</h1>
          <RoleFilterSelect />
        </div>
        <div className="flex flex-col gap-2  items-start text-[12px]">
          <h1 className="ml-1">Search </h1>
          <SearchInput />
        </div>
      </div>
      {isLoading ? (
        <Skeleton className="h-10 w-20 rounded-md bg-gray-200" />
      ) : (
        <div className="flex text-[14px] font-normal items-center gap-1">
          <span className="font-bold">{totalUsers} </span>
          Resualts
        </div>
      )}
    </div>
  );
}
