import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetActiveTripConversations() {
  const Response = await http.get(ApiRoutes.GetActiveTripConversation);
  return Response;
}

export { GetActiveTripConversations };
