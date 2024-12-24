import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function DeleteAddress({ AddressId }: { AddressId: string }) {
  const Response = await http.delete(ApiRoutes.GetAddresses + '/' + AddressId);
  return Response;
}

export { DeleteAddress };
