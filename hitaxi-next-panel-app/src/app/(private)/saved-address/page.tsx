"use client";

import SavedAddressTable from "@/features/saved-address/saved-address-table";
import { Header } from "@/features/saved-address/header";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function SavedAddressPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const searchTerm = searchParams.get("searchTerm") || "";
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 10;

  // Debug log when search params change
  useEffect(() => {
    console.log("URL search parameters:", {
      searchTerm: searchParams.get("searchTerm"),
      userId: searchParams.get("userId"),
      page: searchParams.get("page"),
      perPage: searchParams.get("perPage"),
    });
  }, [searchParams]);

  const handleSearch = (value: string) => {
    console.log("Handling search:", value);

    // Create a new URLSearchParams object to avoid mutating the original
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("searchTerm", value);
    } else {
      params.delete("searchTerm");
    }

    // Reset page to 1 when searching
    params.set("page", "1");

    const newUrl = `${pathname}?${params.toString()}`;
    console.log("Navigating to:", newUrl);

    // Use replace to avoid adding to history stack
    router.replace(newUrl);
  };

  const handleFilterChange = (values: { userId?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    if (values.userId) {
      params.set("userId", values.userId);
    } else {
      params.delete("userId");
    }
    
    // Reset page to 1 when filtering
    params.set("page", "1");
    
    router.replace(`${pathname}?${params.toString()}`);
    setUserId(values.userId);
    setIsFilterApplied(!!values.userId);
  };

  const handleClearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("userId");
    
    // Reset page to 1 when clearing filters
    params.set("page", "1");
    
    router.replace(`${pathname}?${params.toString()}`);
    setUserId(undefined);
    setIsFilterApplied(false);
  };

  
  // Update the state when URL parameters change
  useEffect(() => {
    const currentUserId = searchParams.get("userId") || undefined;
    setUserId(currentUserId);
    setIsFilterApplied(!!currentUserId);
  }, [searchParams]);

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header
        searchTerm={searchTerm}
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        isFilterApplied={isFilterApplied}
        onClearFilter={handleClearFilter}
      />
      {searchTerm && <span>Searching for: "{searchTerm}"</span>}

      <SavedAddressTable
        key={`${searchTerm}-${userId}-${page}-${perPage}`}
        searchTerm={searchTerm}
        userId={userId}
      />
    </div>
  );
}
