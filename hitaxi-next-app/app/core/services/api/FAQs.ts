import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetFAQs() {
  const Response = await http.get(ApiRoutes.GetFAQs);
  console.log(Response.data);
  return Response;
}

export { GetFAQs };
