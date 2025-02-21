import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetTripAddress(AddressId: string) {
  const Response = await http.get(ApiRoutes.GetAddressById + '/' + AddressId);
  return Response.data;
}

export { GetTripAddress };
