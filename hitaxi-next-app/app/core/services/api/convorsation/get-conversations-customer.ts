import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetActiveCustomerServiceConversations() {
  const Response = await http.get(ApiRoutes.GetActiveCustomerConversation);
  return Response;
}

export { GetActiveCustomerServiceConversations };
