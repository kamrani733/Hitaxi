import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetPrivacies() {
  const Response = await http.get(ApiRoutes.GetPrivacies);
  return Response;
}

export { GetPrivacies };
