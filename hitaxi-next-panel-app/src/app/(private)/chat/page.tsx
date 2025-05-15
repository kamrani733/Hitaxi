"use client";

import ConversationTable from "@/features/chat/conversation-table";
import { Header } from "@/features/chat/header";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ChatCategory } from "@/core/types/chat";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [category, setCategory] = useState<number | undefined>(undefined);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const searchTerm = searchParams.get("searchTerm") || "";
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;

  // Debug log when search params change
  useEffect(() => {
    console.log("URL search parameters:", {
      searchTerm: searchParams.get("searchTerm"),
      userId: searchParams.get("userId"),
      category: searchParams.get("category"),
      page: searchParams.get("page"),
      pageSize: searchParams.get("pageSize"),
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

  const handleFilterChange = (values: { userId?: string; category?: number }) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (values.userId) {
      params.set("userId", values.userId);
      setUserId(values.userId);
    }
    
    if (values.category !== undefined) {
      params.set("category", values.category.toString());
      setCategory(values.category);
    } else {
      params.delete("category");
      setCategory(undefined);
    }
    
    // Reset page to 1 when filtering
    params.set("page", "1");
    
    router.replace(`${pathname}?${params.toString()}`);
    setIsFilterApplied(!!values.userId || values.category !== undefined);
  };

  const handleClearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("userId");
    params.delete("category");
    
    // Reset page to 1 when clearing filters
    params.set("page", "1");
    
    router.replace(`${pathname}?${params.toString()}`);
    setUserId(undefined);
    setCategory(undefined);
    setIsFilterApplied(false);
  };

  
  // Update the state when URL parameters change
  useEffect(() => {
    const currentUserId = searchParams.get("userId") || undefined;
    const currentCategory = searchParams.get("category") 
      ? Number(searchParams.get("category")) 
      : undefined;
    
    setUserId(currentUserId);
    setCategory(currentCategory);
    setIsFilterApplied(!!currentUserId || currentCategory !== undefined);
  }, [searchParams]);

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header
        searchTerm={searchTerm}
        category={category}
        userId={userId}
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        isFilterApplied={isFilterApplied}
        onClearFilter={handleClearFilter}
      />
      {searchTerm && <span>Searching for: "{searchTerm}"</span>}

      <ConversationTable
        key={`${searchTerm}-${userId}-${category}-${page}-${pageSize}`}
        searchTerm={searchTerm}
        userId={userId}
        category={category}
      />
    </div>
  );
} 