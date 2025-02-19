import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Driver } from '../../../types/Driver.type';

async function CreateDriverProfile(Driver: Driver) {
  const response = await http.post(ApiRoutes.CreateDriverProfile, {
    LicenseNumber: Driver.LicenseNumber,
    LicenseImgUrl: Driver.LicenseImgUrl,
  });
  return response;
}

export { CreateDriverProfile };
