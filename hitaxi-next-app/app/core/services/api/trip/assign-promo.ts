import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { profileToTrip } from '../../../types/promo.type';

async function AssignPromo(PromoObj: profileToTrip) {
  const Response = await http.post(ApiRoutes.AssignPromo, PromoObj);
  return Response;
}

export { AssignPromo };
