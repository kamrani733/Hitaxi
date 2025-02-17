import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function AcceptQuest(id: string) {
  const Response = await http.post(ApiRoutes.AcceptQuest + '/' + id);
  return Response.data;
}

export { AcceptQuest };
