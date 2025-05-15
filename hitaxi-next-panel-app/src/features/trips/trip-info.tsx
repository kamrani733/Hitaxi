import { Card } from '@/components/ui/card';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Trip } from '@/core/types/trip';
import { statusLabels } from '@/core/types/code';

export default function TripInfo({ trip }: { trip: Trip }) {
  return (
    <Card className="p-4 md:p-5 shadow-sm border rounded-lg">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-800">Trip Info</h3>
          <span className="text-xs text-gray-400">#{trip.id}</span>
        </div>
        <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          {statusLabels[trip.status] ?? 'Unknown'}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormItem>
          <FormLabel>Pickup Location</FormLabel>
          <Input value={trip.pickupLocation} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Dropoff Location</FormLabel>
          <Input value={trip.dropoffLocation} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Distance (km)</FormLabel>
          <Input value={trip.distance.toFixed(2)} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Rating</FormLabel>
          <Input value={trip.rating?.toFixed(1) ?? 'N/A'} readOnly />
        </FormItem>
      </div>
    </Card>
  );
}
