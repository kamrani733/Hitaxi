import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { VehicleInput } from '../../types/Vehicle.type';

async function CreateVehicle(vehicleObj: VehicleInput) {
  const response = await http.post(ApiRoutes.getVehicle, {
    PlateNum: vehicleObj.plateNum,
    Model: vehicleObj.model,
    VehicleType: vehicleObj.vehicleType,
    DriverId: vehicleObj.driverId,
  });
  return response;
}

export { CreateVehicle };
