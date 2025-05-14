import { useQuery } from "@tanstack/react-query";
import { getConversations } from "../../api/chat/conversations";
import { ChatConversation, ChatConversationsResponse } from "@/core/types/chat";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function useGetAllConversations({ 
  userId,
  category,
  searchTerm
}: { 
  userId?: string;
  category?: number;
  searchTerm?: string;
} = {}) {
  const searchParams = useSearchParams();
  const pageNumber = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;

  const { data, isLoading, isError, error, refetch } = useQuery<ChatConversationsResponse>({
    queryKey: ["conversations", { userId, category, searchTerm, pageNumber, pageSize }],
    queryFn: () => getConversations({ userId, category, searchTerm, pageNumber, pageSize }),
    enabled: true,
  });

  // Log for debugging
  useEffect(() => {
    console.log("Chat search parameters changed:", { userId, category, searchTerm, pageNumber, pageSize });
  }, [userId, category, searchTerm, pageNumber, pageSize]);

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
    pageSize
  };
} 