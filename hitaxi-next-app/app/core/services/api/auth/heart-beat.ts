import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function PostHeartBeat() {
  try {
    const response = await http.post(ApiRoutes.HeartBeat);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { PostHeartBeat };
