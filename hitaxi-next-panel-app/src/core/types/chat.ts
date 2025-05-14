export interface ChatParticipant {
  userName: string;
  fullName: string;
  profileImageUrl: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  status: number;
}

export interface ChatConversation {
  id: string;
  participant1: ChatParticipant;
  participant2: ChatParticipant;
  lastMessage?: string;
  updatedAt?: string;
  status: number;
  category: number;
  messages: ChatMessage[];
}

export interface ChatConversationsResponse {
  conversations: ChatConversation[];
  totalCount: number;
}

export enum ChatCategory {
  All = -1, // Special value for filtering all categories
  CustomerService = 0,
  Trip = 5
}

export interface ChatMessagesResponse {
  messages: ChatMessage[];
  totalCount: number;
} 