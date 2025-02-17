import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetFAQs() {
  const Response = await http.get(ApiRoutes.GetFAQs);
  return Response;
}

export { GetFAQs };
