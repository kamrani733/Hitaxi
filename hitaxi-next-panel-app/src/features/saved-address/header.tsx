"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import Filter from "@/features/saved-address/filter";

interface HeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
  onFilterChange: (values: { userId?: string }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export const Header = ({
  searchTerm,
  onSearch,
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: HeaderProps) => {
  const [value, setValue] = useState(searchTerm);
  const debouncedValue = useDebounce(value, 500);

  // Update local state when URL search term changes
  useEffect(() => {
    if (searchTerm !== value) {
      setValue(searchTerm);
    }
  }, [searchTerm]);

  // Update URL when debounced value changes
  useEffect(() => {
    if (debouncedValue !== searchTerm) {
      console.log("Search value changed:", debouncedValue);
      onSearch(debouncedValue);
    }
  }, [debouncedValue, onSearch, searchTerm]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    console.log("Setting input value:", newValue);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl">Saved Addresses</h1>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-start gap-4">
          <Filter
            onFilterChange={onFilterChange}
            isFilterApplied={isFilterApplied}
            onClearFilter={onClearFilter}
          />
          <Input
            placeholder="Search addresses..."
            value={value}
            onChange={handleInputChange}
            className="h-9 w-[150px] lg:w-[250px]"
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
