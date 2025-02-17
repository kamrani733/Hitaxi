import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Address } from '../../../types/Address.type';

async function CreateTripAddress(AddressObj: Address) {
  const Response = await http.post(ApiRoutes.CreateTripAddress, {
    PlaceId: AddressObj.id,
    Lng: AddressObj.lng,
    Lat: AddressObj.lat,
    AddressDetail: AddressObj.description,
    AddressName: AddressObj.name,
  });
  return Response;
}

export { CreateTripAddress };
