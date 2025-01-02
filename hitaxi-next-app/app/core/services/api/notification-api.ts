import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { NotificationRequest } from '../../types/notification-setting-options.type';

async function sendNotification(notificationRequest: NotificationRequest) {
  try {
    const response = await http.post(
      ApiRoutes.StartNotification,
      notificationRequest,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error: any) {
    // Log the full error object to understand the issue better
    console.error(
      'Error in sendNotification:',
      error.response ? error.response.data : error.message
    );
    throw error;
  }
}

export { sendNotification };
