import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

interface props {
  LicenseNumber: string;
  LicenseImgUrl: string;
}

async function CreateDriverProfile(Driver: props) {
  const response = await http.post(ApiRoutes.CreateDriverProfile, {
    LicenseNumber: Driver.LicenseNumber,
    LicenseImgUrl: Driver.LicenseImgUrl,
  });
  return response;
}

export { CreateDriverProfile };
