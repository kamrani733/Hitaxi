import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { ChatCategory, ChatConversation, ChatConversationsResponse, ChatMessagesResponse } from "@/core/types/chat";

async function getConversations({
  userId,
  category,
  searchTerm,
  pageNumber = 1,
  pageSize = 10,
}: {
  userId?: string;
  category?: number;
  searchTerm?: string;
  pageNumber?: number;
  pageSize?: number;
} = {}): Promise<ChatConversationsResponse> {
  const url = `${ApiRoutes.chat}/inbox/all`;
  
  let params: Record<string, string | number | undefined> = {
    pageNumber,
    pageSize,
  };
  
  if (userId) {
    params.userId = userId;
  }
  
  if (category !== undefined && category !== ChatCategory.All) {
    params.category = category;
  }
  
  if (searchTerm) {
    params.searchTerm = searchTerm;
  }

  const response = await http.get(url, { params });
  return response.data;
}

async function getConversationById(id: string): Promise<ChatConversation> {
  const response = await http.get(`${ApiRoutes.chat}/conversation/${id}`);
  return response.data;
}

async function getConversationMessages({
  conversationId,
  pageNumber = 1,
  pageSize = 50,
}: {
  conversationId: string;
  pageNumber?: number;
  pageSize?: number;
}): Promise<ChatMessagesResponse> {
  const url = `${ApiRoutes.chat}/messages/${conversationId}`;
  
  const params = {
    pageNumber,
    pageSize,
  };

  const response = await http.get(url, { params });
  return response.data;
}

async function deleteConversation(conversationId: string) {
  const response = await http.delete(`${ApiRoutes.chat}/delete-conversation/${conversationId}`);
  return response.data;
}

export {
  getConversations,
  getConversationById,
  getConversationMessages,
  deleteConversation
}; 