import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetPrivacies(lang?: string) {
  // If language is provided, pass it as a query parameter
  const url = lang ? `${ApiRoutes.GetPrivacies}?lang=${lang}` : ApiRoutes.GetPrivacies;
  const Response = await http.get(url);
  return Response;
}

export { GetPrivacies };
