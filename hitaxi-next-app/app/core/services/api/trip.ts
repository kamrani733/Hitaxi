import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function CancelTaxi(id: string, reasons: object) {
  const Response = await http.post(`${ApiRoutes.CancelTaxi}/${id}`, reasons);
  return Response;
}

export { CancelTaxi };
