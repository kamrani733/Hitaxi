import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetAddress({ AddressId }: { AddressId: string }) {
  const Response = await http.get(ApiRoutes.GetAddressById + '/' + AddressId);
  return Response;
}

export { GetAddress };
