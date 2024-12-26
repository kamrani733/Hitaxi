import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Message } from '../../types/message.type';
import { Conversation } from '../../types/conversation.type';

async function startConversation(ConversationObj: Conversation) {
  const Response = await http.post(ApiRoutes.SendMessage, {
    ReceiverId: ConversationObj.receiverId,
    SenderId: ConversationObj.senderId,
    Text: ConversationObj.text,
  });
  return Response;
}

async function sendMessage(MessageObj: Message) {
  const Response = await http.post(ApiRoutes.SendMessage, {
    ReceiverId: MessageObj.receiverId,
    SenderId: MessageObj.senderId,
    Text: MessageObj.text,
    ConversationId: MessageObj.conversationId,
  });
  return Response;
}

async function closeConversation(ConversationId: string) {
  const Response = await http.post(
    ApiRoutes.CloseConversation + '/' + ConversationId
  );
  return Response;
}

async function getConversations() {
  const Response = await http.get(ApiRoutes.GetConversation);
  return Response;
}

async function getConversation(ConversationId: string) {
  const Response = await http.get(
    ApiRoutes.GetConversation + '/' + ConversationId
  );
  return Response;
}

export {
  sendMessage,
  startConversation,
  closeConversation,
  getConversations,
  getConversation,
};
