"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import ChatFilter from "./filter";
import { PerPageSelect } from "@/features/users/header/page-size-selector";

interface HeaderProps {
  searchTerm: string;
  category?: number;
  userId?: string;
  onSearch: (value: string) => void;
  onFilterChange: (values: { userId?: string; category?: number }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export function Header({
  searchTerm,
  category,
  userId,
  onSearch,
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: HeaderProps) {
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
      onSearch(debouncedValue);
    }
  }, [debouncedValue, onSearch, searchTerm]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Conversations</h1>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-start gap-4">
          <PerPageSelect perPageOptions={[8, 10, 20, 30]} />
          <ChatFilter
            category={category}
            userId={userId}
            onFilterChange={onFilterChange}
            isFilterApplied={isFilterApplied}
            onClearFilter={onClearFilter}
          />
          <Input
            placeholder="Search messages..."
            value={value}
            onChange={handleInputChange}
            className="h-9 w-[150px] lg:w-[250px]"
          />
        </div>
        <div>
        </div>
      </div>
    </>
  );
} 