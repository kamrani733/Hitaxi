import http from '@/app/core/services/interceptor/index.interceptor';
import { setItem } from '../../../utils/storage.service';
import { ApiRoutes } from '../api-routs';

async function RefreshToken() {
  try {
    const response = await http.post(ApiRoutes.refreshToken);
    if (response.data && response.data.token) {
      setItem('token', response.data.token);
      return response.data; // Return the new token data
    } else {
      throw new Error('Failed to refresh token');
    }
  } catch (error) {
    throw new Error('Failed to refresh token');
  }
}

export { RefreshToken };
