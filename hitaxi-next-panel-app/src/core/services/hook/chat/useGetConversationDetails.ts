import { useQuery } from "@tanstack/react-query";
import { getConversationById } from "../../api/chat/conversations";
import { ChatConversation, ChatMessage } from "@/core/types/chat";

export default function useGetConversationDetails(conversationId: string) {
  const { 
    data: conversation,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery<ChatConversation>({
    queryKey: ["conversation", conversationId],
    queryFn: () => getConversationById(conversationId),
    enabled: !!conversationId,
  });

  return {
    conversation,
    messages: conversation?.messages || [],
    isLoading,
    isError,
    error,
    refetch
  };
} 