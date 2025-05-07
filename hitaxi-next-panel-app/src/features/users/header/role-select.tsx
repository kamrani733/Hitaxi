"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RoleFilterSelectProps {
  roleFilterOptions?: string[];
  roleFilterSearchParam?: string;
  pageSearchParam?: string;
}

export function RoleFilterSelect({
  roleFilterOptions = ["All", "User", "Driver", "CustomerService"],
  roleFilterSearchParam = "roleFilter",
  pageSearchParam = "page",
}: RoleFilterSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentRoleFilter =
    searchParams.get(roleFilterSearchParam) || roleFilterOptions[0];

  const updateRoleFilter = (newRoleFilter: string) => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (newRoleFilter === "All") {
      newSearchParams.delete(roleFilterSearchParam);
    } else newSearchParams.set(roleFilterSearchParam, newRoleFilter);

    // reset page:
    newSearchParams.set(pageSearchParam, "1");

    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
  };

  return (
    <div className="flex justify-end mb-6">
      <Select value={currentRoleFilter} onValueChange={updateRoleFilter}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select Role" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {roleFilterOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
