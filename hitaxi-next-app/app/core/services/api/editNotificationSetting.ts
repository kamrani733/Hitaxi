import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { StatusResponseType } from '../../types/notification-setting-options.type';

async function editNotificationSetting(UpdatedObj: StatusResponseType) {
  try {
    const response = await http.put(
      ApiRoutes.GetSettingNotification,
      UpdatedObj
    );
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { editNotificationSetting };
