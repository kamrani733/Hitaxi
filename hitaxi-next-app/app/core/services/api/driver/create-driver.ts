import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

interface props {
  LicenseNumber: string;
  LicenseImgUrl: string;
}

async function UpdateDriverProfile(Driver: props) {
  const response = await http.put(ApiRoutes.CreateDriverProfile, {
    LicenseNumber: Driver.LicenseNumber,
    LicenseImgUrl: Driver.LicenseImgUrl,
  });
  return response;
}

export { UpdateDriverProfile };
