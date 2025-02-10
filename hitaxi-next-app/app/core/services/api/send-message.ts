import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Message } from '../../types/message.type';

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

export { sendMessage };
