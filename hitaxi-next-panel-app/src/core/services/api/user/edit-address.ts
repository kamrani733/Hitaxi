import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { AddressUpdate } from "@/core/types/address";

async function EditAddress({
  id,
  newData,
}: {
  id: string;
  newData: AddressUpdate;
}) {
  const response = await http.put(ApiRoutes.userAddresses + "/" + id, {
    PlaceId: newData.PlaceId,
    Lng: newData.Lng,
    Lat: newData.Lat,
    AddressDetail: newData.AddressDetail,
    AddressName: newData.AddressName,
  });

  return response.data;
}

export { EditAddress };
