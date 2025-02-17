import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { getItem } from '../../../utils/storage.service';

async function GetUser() {
  if (getItem('token')) {
    try {
      const response = await http.get(ApiRoutes.getUser);
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  } else {
    console.log('user is not authenticated');
  }
}

export { GetUser };
