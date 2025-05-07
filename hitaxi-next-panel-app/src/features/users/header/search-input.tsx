"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CircleX, Search } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SearchInputProps {
  searchTermSearchParam?: string;
  pageSearchParam?: string;
}

export function SearchInput({
  searchTermSearchParam = "searchTerm",
  pageSearchParam = "page",
}: SearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = React.useState(
    searchParams.get(searchTermSearchParam) || ""
  );

  const updateSearchTerm = (newSearchTerm: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (newSearchTerm) {
      newSearchParams.set(searchTermSearchParam, newSearchTerm);
    } else {
      newSearchParams.delete(searchTermSearchParam);
    }
    newSearchParams.set(pageSearchParam, "1"); // Reset to page 1

    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchTerm(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm("");
    updateSearchTerm("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-end items-center mb-6 space-x-2 max-w-md"
    >
      <Input
        type="text"
        placeholder="Search ..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-[280px]"
      />

      <Button type="submit" size="icon">
        <Search className="h-4 w-4" />
      </Button>

      {searchTerm != "" && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleClear}
                className="size-9 bg-red-500 hover:bg-red-400"
              >
                <CircleX className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear Search</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </form>
  );
}
