import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetPendingConversations() {
  const Response = await http.get(ApiRoutes.GetPendingConversations);
  return Response;
}

export { GetPendingConversations };
