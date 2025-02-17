import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function TripPrices(TripId: string) {
  try {
    const response = await http.post(ApiRoutes.GetTripPrices, {
      TripId: TripId,
    });
    return response.data;
  } catch (error) {
    return error;
  }
}

export { TripPrices };
