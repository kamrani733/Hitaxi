import { useQuery } from "@tanstack/react-query";
import { getConversations } from "../../api/chat/conversations";
import { ChatConversation, ChatConversationsResponse } from "@/core/types/chat";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function useGetAllConversations({ 
  userId,
  category,
  searchTerm,
  perPage: perPageOption
}: { 
  userId?: string;
  category?: number;
  searchTerm?: string;
  perPage?: number;
} = {}) {
  const searchParams = useSearchParams();
  const pageNumber = Number(searchParams.get("page")) || 1;
  const perPage = perPageOption || Number(searchParams.get("perPage")) || 10;

  const { data, isLoading, isError, error, refetch } = useQuery<ChatConversationsResponse>({
    queryKey: ["conversations", { userId, category, searchTerm, pageNumber, perPage }],
    queryFn: () => getConversations({ 
      userId, 
      category, 
      searchTerm, 
      pageNumber, 
      pageSize: perPage 
    }),
    enabled: true,
  });

  // Log for debugging
  useEffect(() => {
    console.log("Chat search parameters changed:", { userId, category, searchTerm, pageNumber, perPage });
  }, [userId, category, searchTerm, pageNumber, perPage]);

  const conversations = data?.conversations || [];
  const totalCount = data?.totalCount || 0;

  return { 
    conversations, 
    totalCount, 
    isLoading, 
    isError, 
    error,
    refetch,
    currentPage: pageNumber,
    pageSize: perPage
  };
} 