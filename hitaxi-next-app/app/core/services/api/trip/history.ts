import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetHistory(id: string, pageNumber: number, pageSize: number, status: number) {
  const params = { pageNumber: pageNumber, pageSize: pageSize, status: status };
  const Response = await http.get(ApiRoutes.GetHistory + '/' + id, { params });
  return Response;
}

export { GetHistory };
