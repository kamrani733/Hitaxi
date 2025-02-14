import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function MakeConversationRead(conversationId: string) {
  const response = await http.post(ApiRoutes.MarkasRead, {
    ConversationId: conversationId,
  });
  return response.data;
}

export { MakeConversationRead };
