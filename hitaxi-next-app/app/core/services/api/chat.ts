import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Message } from '../../types/message.type';
import { Conversation } from '../../types/conversation.type';

async function startConversation(ConversationObj: Conversation) {
  try {
    const Response = await http.post(ApiRoutes.StartConversation, {
      ReceiverId: ConversationObj.receiverId,
      SenderId: ConversationObj.senderId,
      Text: ConversationObj.text,
    });
    return Response;
  } catch (error) {
    throw new Error(`Failed to fetch conversations: ${error}`);
  }
}

async function sendMessage(MessageObj: Message) {
  try {
    const Response = await http.post(ApiRoutes.SendMessage, {
      ReceiverId: MessageObj.receiverId,
      SenderId: MessageObj.senderId,
      Text: MessageObj.text,
      ConversationId: MessageObj.conversationId,
    });
    return Response;
  } catch (error) {
    throw new Error(`Failed to fetch conversations: ${error}`);
  }
}

async function closeConversation(ConversationId: string) {
  try {
    const Response = await http.post(
      ApiRoutes.CloseConversation + '/' + ConversationId
    );
    return Response;
  } catch (error) {
    throw new Error(`Failed to fetch conversations: ${error}`);
  }
}

async function getConversations() {
  try {
    const response = await http.get(ApiRoutes.GetConversation);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch conversations: ${error}`);
  }
}

async function getConversation(conversationId: string) {
  // Remove any leading or trailing quotes if present
  const cleanConversationId = conversationId.replace(/^"|"$/g, '');
  console.log(cleanConversationId);
  try {
    const response = await http.get(
      `${ApiRoutes.GetConversation}/${encodeURIComponent(cleanConversationId)}`
    );
    return response; // Assuming the API returns the conversation data
  } catch (error) {
    throw new Error(`Failed to fetch conversation: ${error}`);
  }
}

export {
  sendMessage,
  startConversation,
  closeConversation,
  getConversations,
  getConversation,
};
