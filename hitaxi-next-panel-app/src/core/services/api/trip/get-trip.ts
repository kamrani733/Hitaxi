import http from '@/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '@/core/services/api-routs';

async function GetTrip({ id }: { id: string }) {
  const response = await http.get(ApiRoutes.fullTrip + '/' + id);

  return response.data;
}

export { GetTrip };
