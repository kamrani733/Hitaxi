import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { VehicleInput } from '../../types/Vehicle.type';

async function EditVehicle(vehicleObj: VehicleInput, vehicleId: string) {
  // Construct the URL with the vehicleId as a path parameter
  const url = `${ApiRoutes.getVehicle}/${vehicleId}`;

  // Send the PUT request with the updated URL and the vehicle data
  const response = await http.put(url, {
    PlateNum: vehicleObj.plateNum,
    VehicleType: vehicleObj.vehicleType,
    Model: vehicleObj.model,
  });

  return response;
}

export { EditVehicle };