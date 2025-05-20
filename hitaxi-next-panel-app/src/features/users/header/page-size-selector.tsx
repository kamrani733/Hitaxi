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

interface PerPageSelectProps {
  perPageOptions?: number[];
  perPageSearchParam?: string;
  pageSearchParam?: string;
}

export function PerPageSelect({
  perPageOptions = [8, 10, 20],
  perPageSearchParam = "perPage",
  pageSearchParam = "page",
}: PerPageSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPerPage =
    searchParams.get(perPageSearchParam) || String(perPageOptions[0]);

  const updatePerPage = (newPerPage: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set(perPageSearchParam, newPerPage);
    newSearchParams.set(pageSearchParam, "1");
    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
  };

  return (
    <div className="flex justify-end mb-6">
      <Select value={currentPerPage} onValueChange={updatePerPage}>
        <SelectTrigger className="w-fit">
          <SelectValue placeholder="Per Page" />
        </SelectTrigger>
        <SelectContent className="dark:bg-DarkBg dark:text-DarkText">
          <SelectGroup>
            {perPageOptions.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {option} per page
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
