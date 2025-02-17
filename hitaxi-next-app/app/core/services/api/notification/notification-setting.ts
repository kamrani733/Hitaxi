import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetSettingNotifications() {
  const Response = await http.get(ApiRoutes.GetSettingNotification);
  return Response;
}

export { GetSettingNotifications };
