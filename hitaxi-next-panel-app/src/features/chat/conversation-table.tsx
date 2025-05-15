"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { ConversationColumns, handleChatRowClick } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllConversations from "@/core/services/hook/chat/useGetAllConversations";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import ChatPagination from "./pagination";

interface ConversationTableProps {
  searchTerm: string;
  userId?: string;
  category?: number;
}

export default function ConversationTable({ 
  searchTerm, 
  userId, 
  category 
}: ConversationTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const perPageParam = Number(searchParams.get("perPage")) || 10;
  
  const { 
    conversations, 
    totalCount, 
    isLoading, 
    isError, 
    error,
    refetch,
    pageSize 
  } = useGetAllConversations({ 
    searchTerm, 
    userId,
    category,
    perPage: perPageParam
  });
  
  // Refetch when search term, userId, category, or perPage changes
  useEffect(() => {
    refetch();
  }, [searchTerm, userId, category, perPageParam, refetch]);

  const displayCount = conversations?.length || 0;
  
  // Determine if we're in the user context
  const isUserContext = pathname.includes('/users/');
  
  // Custom row click handler based on context
  const handleRowClick = (row: any) => {
    if (isUserContext) {
      // In user context, update the URL with the conversation ID
      router.push(`${pathname}?conversationId=${row.id}`);
    } else {
      // In chat context, navigate to the conversation page
      handleChatRowClick(row, router);
    }
  };

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading conversations: {error?.message || "Unknown error"}
      </div>
    );
  }

  return (
    <div>
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : Array.isArray(conversations) && conversations.length > 0 ? (
        <>
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {displayCount} conversations matching "{searchTerm}"
            </div>
          )}
          <DataTable 
            columns={ConversationColumns} 
            data={conversations} 
            onRowClick={(row) => handleRowClick(row.original)}
          />
          
          {totalCount > pageSize && (
            <div className="mt-10">
              <ChatPagination 
                totalItems={totalCount} 
                pageSize={pageSize} 
              />
            </div>
          )}
        </>
      ) : (
        <div className="text-center mt-20">
          {searchTerm ? (
            <div>
              <h1 className="text-xl font-medium">No matching conversations found</h1>
              <p className="text-muted-foreground mt-2">
                No conversations match your search for "{searchTerm}"
              </p>
            </div>
          ) : (
            <h1 className="text-xl font-medium">No Conversations Found</h1>
          )}
        </div>
      )}
    </div>
  );
} 