import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { VehicleInput } from '../../../types/Vehicle.type';

async function EditVehicle(vehicleObj: VehicleInput, vehicleId: string) {
  const url = `${ApiRoutes.getVehicle}/${vehicleId}`;
  console.log('url', vehicleObj, vehicleId);
  const response = await http.put(url, {
    PlateNum: vehicleObj.plateNum,
    VehicleType: vehicleObj.vehicleType,
    Model: vehicleObj.model,
    Status: vehicleObj.status,
  });

  return response;
}

export { EditVehicle };
