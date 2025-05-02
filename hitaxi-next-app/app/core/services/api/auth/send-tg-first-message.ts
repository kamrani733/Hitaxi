import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function SendTgFirstMessage(chatId: string) {
  const response = await http.post(ApiRoutes.sendTgFirstMessage + '/' + chatId);

  return response.data;
}

export { SendTgFirstMessage };
