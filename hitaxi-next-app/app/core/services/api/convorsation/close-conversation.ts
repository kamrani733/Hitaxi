import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function closeConversation(ConversationId: string) {
  try {
    const Response = await http.post(ApiRoutes.CloseConversation + '/' + ConversationId);
    return Response;
  } catch (error) {
    throw new Error(`Failed to fetch conversations: ${error}`);
  }
}

export { closeConversation };
