import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetAddresses() {
  const Response = await http.get(ApiRoutes.GetAddresses);
  console.log(Response);
  return Response.data;
}

export { GetAddresses };
