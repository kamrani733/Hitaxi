import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { getItem } from '../../utils/storage.service';

async function GetVehicle() {
  const response = await http.get(ApiRoutes.getVehicle);
  return response.data;
}

export { GetVehicle };
