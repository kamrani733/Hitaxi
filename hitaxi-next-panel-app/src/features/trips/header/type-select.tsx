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

interface FilterSelectProps {
  FilterOptions?: string[];
  FilterSearchParam?: string;
  pageSearchParam?: string;
}

export function TypeFilterSelect({
  FilterOptions = ["All", "Standard", "Comfort", "Business", "Minibus"],
  FilterSearchParam = "type",
  pageSearchParam = "page",
}: FilterSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentFilter = searchParams.get(FilterSearchParam) || FilterOptions[0];

  const updateFilter = (newFilter: string) => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (newFilter === "All") {
      newSearchParams.delete(FilterSearchParam);
    } else newSearchParams.set(FilterSearchParam, newFilter);

    // reset page:
    newSearchParams.set(pageSearchParam, "1");

    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
  };

  return (
    <div className="flex justify-end mb-6">
      <Select value={currentFilter} onValueChange={updateFilter}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {FilterOptions.map((option) => (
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
