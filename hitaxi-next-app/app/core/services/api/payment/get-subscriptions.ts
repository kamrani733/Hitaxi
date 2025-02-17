import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetAllSubscriptions() {
  const Response = await http.get(ApiRoutes.GetAllSubscriptions);
  return Response;
}

export { GetAllSubscriptions };
