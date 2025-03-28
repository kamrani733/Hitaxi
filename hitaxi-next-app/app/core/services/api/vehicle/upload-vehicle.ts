import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function UploadVehicleImage(formData: FormData, id: string): Promise<any> {
  try {
    const response = await http.post(ApiRoutes.uploadVehicleImage + '/' + id, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { UploadVehicleImage };
