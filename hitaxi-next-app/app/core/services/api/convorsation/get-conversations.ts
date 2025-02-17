import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetConversations() {
  const Response = await http.get(ApiRoutes.GetAlltheConversations);
  return Response;
}

export { GetConversations };
