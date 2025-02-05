import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { VehicleDelete } from '../../types/Vehicle.type';

async function DeleteVehicle(vehicleObj: VehicleDelete) {
    const response = await http.delete(ApiRoutes.getVehicle, {
      params: { VehicleId: vehicleObj.VehicleId  , DriverId : vehicleObj.driverId},
    });
    return response;
  }
  

export { DeleteVehicle };
