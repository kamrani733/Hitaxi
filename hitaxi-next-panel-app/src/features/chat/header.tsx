"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChatCategory } from "@/core/types/chat";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
  onFilterChange: (values: { userId?: string; category?: number }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export function Header({
  searchTerm,
  onSearch,
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: HeaderProps) {
  const [searchValue, setSearchValue] = useState(searchTerm);

  // Update local state when prop changes
  useEffect(() => {
    setSearchValue(searchTerm);
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-3xl font-bold tracking-tight">Conversations</h2>
      <div className="flex flex-col sm:flex-row gap-2 w-full max-w-[600px]">
        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-sm items-center space-x-2"
        >
          <Input
            type="text"
            placeholder="Search messages..."
            className="h-9"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <Button type="submit" size="sm" className="h-9">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </form>

        <div className="flex gap-2">
          <Select
            onValueChange={(value) => onFilterChange({ category: Number(value) })}
          >
            <SelectTrigger className="w-[180px] h-9">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ChatCategory.CustomerService.toString()}>
                Customer Service
              </SelectItem>
              <SelectItem value={ChatCategory.Trip.toString()}>
                Trip Related
              </SelectItem>
            </SelectContent>
          </Select>

          {isFilterApplied && (
            <Button size="sm" variant="outline" onClick={onClearFilter} className="h-9">
              <Badge variant="outline" className="ml-2">
                Clear Filters
              </Badge>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
} 