import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetChats(pageNumber: number, pageSize: number, category: number) {
  const params = { pageNumber: pageNumber, pageSize: pageSize, category: category };
  const Response = await http.get(ApiRoutes.GetAllInbox, { params });
  return Response;
}

export { GetChats };
