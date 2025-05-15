import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { Vehicle } from "@/core/types/vehicle";

async function EditVehicle({
  id,
  newData,
}: {
  id: string;
  newData: Pick<Vehicle, "plateNum" | "status" | "model" | "vehicleType">;
}) {
  const response = await http.put(ApiRoutes.userVehicle + "/" + id, newData);

  return response.data;
}

export { EditVehicle };
