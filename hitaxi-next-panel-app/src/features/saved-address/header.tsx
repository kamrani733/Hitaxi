"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";

interface HeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export const Header = ({ searchTerm, onSearch }: HeaderProps) => {
  const [value, setValue] = useState(searchTerm);
  const debouncedValue = useDebounce(value, 500);

  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue, onSearch]);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Saved Addresses</h1>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <Input
            placeholder="Search addresses..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="h-8 w-[150px] lg:w-[250px]"
          />
        </div>
        <Button asChild>
          <Link href="/saved-address/create">
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </Button>
      </div>
    </>
  );
}; 