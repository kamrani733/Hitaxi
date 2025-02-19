import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../../types/trip.type';

async function EditTrip(TripObj: TripType, TripId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout

  // Log the request details
  console.log('Sending PUT request to:', ApiRoutes.CreateTrip + '/' + TripId);
  console.log('Request Payload:', {
    Status: TripObj.status,
    TotalCost: TripObj.totalCost,
    Tip: TripObj.tip,
    FinalCost: TripObj.finalCost,
    Promos: TripObj.promos,
  });

  try {
    const response = await http.put(
      ApiRoutes.CreateTrip + '/' + TripId,
      {
        Status: TripObj.status,
        TotalCost: TripObj.totalCost,
        Tip: TripObj.tip,
        FinalCost: TripObj.finalCost,
        Promos: TripObj.promos,
      },
      { signal: controller.signal } // Pass the AbortController signal
    );

    clearTimeout(timeoutId); // Clear the timeout if the request succeeds
    return response;
  } catch (error) {
    clearTimeout(timeoutId); // Clear the timeout if the request fails
    console.error('Error in EditTrip:', error);
  }
}

export { EditTrip };
