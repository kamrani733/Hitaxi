import { useQuery } from "@tanstack/react-query";
import { getConversationById, getConversationMessages } from "../../api/chat/conversations";
import { ChatConversation, ChatMessage } from "@/core/types/chat";

export default function useGetConversationDetails(conversationId: string) {
  const { 
    data: conversation,
    isLoading: isConversationLoading,
    isError: isConversationError,
    error: conversationError 
  } = useQuery<ChatConversation>({
    queryKey: ["conversation", conversationId],
    queryFn: () => getConversationById(conversationId),
    enabled: !!conversationId,
  });

  const { 
    data: messagesData,
    isLoading: isMessagesLoading,
    isError: isMessagesError,
    error: messagesError,
    refetch: refetchMessages
  } = useQuery({
    queryKey: ["conversation-messages", conversationId],
    queryFn: () => getConversationMessages({ conversationId }),
    enabled: !!conversationId,
  });

  const messages = messagesData?.messages || [];
  const totalMessages = messagesData?.totalCount || 0;

  const isLoading = isConversationLoading || isMessagesLoading;
  const isError = isConversationError || isMessagesError;
  const error = conversationError || messagesError;

  return {
    conversation,
    messages,
    totalMessages,
    isLoading,
    isError,
    error,
    refetchMessages
  };
} 