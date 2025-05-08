import http from '@/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '@/core/services/api-routs';

async function getUser(userId: string) {
  const params = {
    userId: userId,
  };

  const response = await http.get(ApiRoutes.user, { params });

  return response.data;
}

export { getUser };
