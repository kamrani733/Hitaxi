import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { PendingConversation } from '@/app/core/types/conversation.type';

async function startConversation(ConversationObj: PendingConversation) {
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

export { startConversation };
