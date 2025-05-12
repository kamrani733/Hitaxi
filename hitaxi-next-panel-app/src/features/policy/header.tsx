"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, X } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface HeaderProps {
  searchTerm?: string;
}

export function Header({ searchTerm = "" }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = React.useState(searchTerm);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams(searchParams);
    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearSearch = () => {
    setSearch("");
    const params = new URLSearchParams(searchParams);
    params.delete("search");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap md:flex-nowrap gap-3 items-center justify-between py-4">
      <div>
        <h1 className="font-medium text-lg md:text-xl">Policies</h1>
        <p className="text-sm text-muted-foreground">
          Manage app policies and agreements
        </p>
      </div>
      
      <div className="flex gap-3 items-center w-full md:w-auto">
        <form onSubmit={handleSearch} className="flex items-center relative w-full md:w-auto">
          <Input
            placeholder="Search policies..."
            className="h-9 md:w-[200px] lg:w-[250px] pr-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button 
              type="button" 
              onClick={clearSearch}
              className="absolute right-10 cursor-pointer"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
          <button 
            type="submit" 
            className="absolute right-2 cursor-pointer"
          >
            <Search className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        </form>
        
        <Link href="/policy/create">
          <Button size="sm" className="h-9">
            <Plus className="h-4 w-4 mr-1" />
            Add New
          </Button>
        </Link>
      </div>
    </div>
  );
} 