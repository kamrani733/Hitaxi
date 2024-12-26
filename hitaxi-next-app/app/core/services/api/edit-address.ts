import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { Address } from '../../types/Address.type';

async function EditAddress({
  AddressId,
  AddressObj,
}: {
  AddressId: string;
  AddressObj: Address;
}) {
  const Response = await http.put(ApiRoutes.GetAddresses + '/' + AddressId, {
    PlaceId: AddressObj.id,
    Lng: AddressObj.lng,
    Lat: AddressObj.lat,
    AddressDetail: AddressObj.description,
    AddressName: AddressObj.name,
  });
  return Response;
}

export { EditAddress };
