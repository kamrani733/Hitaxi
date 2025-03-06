import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { AxiosResponse } from 'axios';
import { DriverProfile } from '@/app/core/types/Driver.type';

async function GetDriver(id: string | null) {
  if (id == null) return;
  try {
    const response: AxiosResponse<DriverProfile> = await http.get(ApiRoutes.getDriver + '/' + id);
    console.log('driver profile', response.data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { GetDriver };
