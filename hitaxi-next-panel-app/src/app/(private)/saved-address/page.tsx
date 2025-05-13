"use client";

import SavedAddressTable from "@/features/saved-address/saved-address-table";
import { Header } from "@/features/saved-address/header";
import Filter from "@/features/saved-address/filter";
import { useState } from "react";

export default function SavedAddressPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const handleFilterChange = (values: { userId?: string }) => {
    setUserId(values.userId);
    setIsFilterApplied(!!values.userId);
  };

  const handleClearFilter = () => {
    setUserId(undefined);
    setIsFilterApplied(false);
  };

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
        <Filter 
          onFilterChange={handleFilterChange} 
          isFilterApplied={isFilterApplied}
          onClearFilter={handleClearFilter}
        />
      
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {searchTerm && <span>Searching for: "{searchTerm}"</span>}
        </div>
      </div>
      
      <SavedAddressTable searchTerm={searchTerm} userId={userId} />
    </div>
  );
} 