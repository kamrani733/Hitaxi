import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetCustomerServiceConversations() {
  const Response = await http.get(ApiRoutes.GetCustomerConversation);
  return Response;
}

export { GetCustomerServiceConversations };
