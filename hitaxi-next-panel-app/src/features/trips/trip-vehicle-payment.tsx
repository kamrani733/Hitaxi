import { Card } from "@/components/ui/card";
import { FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Trip } from "@/core/types/trip";
import { carTypeLabels } from "@/core/types/code";

export default function TripVehiclePayment({ trip }: { trip: Trip }) {
  const getCarType = () => {
    const type =
      typeof trip.carType === "number"
        ? trip.carType
        : parseInt(trip.carType ?? "-1");
    return carTypeLabels[type] ?? "Unknown";
  };

  return (
    <Card className="p-4 md:p-5 shadow-sm border rounded-lg">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Vehicle & Payment
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormItem>
          <FormLabel>Car Type</FormLabel>
          <Input value={getCarType()} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Car Model</FormLabel>
          <Input value={trip.carModel ?? "N/A"} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Plate Number</FormLabel>
          <Input value={trip.plateNumber ?? "N/A"} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Total Cost</FormLabel>
          <Input value={`$${trip.totalCost?.toFixed(2) ?? "N/A"}`} readOnly />
        </FormItem>
        <FormItem>
          <FormLabel>Tip</FormLabel>
          <Input value={`$${trip.tip?.toFixed(2) ?? "0.00"}`} readOnly />
        </FormItem>
        <FormItem className="sm:col-span-2">
          <FormLabel>Final Cost</FormLabel>
          <Input
            value={`$${trip.finalCost?.toFixed(2) ?? "N/A"}`}
            className="font-semibold text-green-600"
            readOnly
          />
        </FormItem>
      </div>
    </Card>
  );
}
