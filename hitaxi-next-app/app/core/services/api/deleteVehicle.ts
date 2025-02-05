import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { VehicleDelete } from '../../types/Vehicle.type';

async function DeleteVehicle(vehicleObj: VehicleDelete) {
    const url = `${ApiRoutes.getVehicle}/${vehicleObj.VehicleId}`;
    const response = await http.delete(url);  
    return response;
}

export { DeleteVehicle };