import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import useGetDriver from "@/core/services/hook/user/useGetDriver";
import { Star } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

const DriverCard = () => {
  const { id } = useParams();
  const { driver, isLoading } = useGetDriver({ id: id as string });

  return (
    <Card className="p-4 shadow-sm mt-10">
      <h3 className="text-lg font-semibold">Driver Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Car Model</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">{driver?.carModel}</span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Plate Number</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">{driver?.plateNum}</span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">License Number</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">
              {driver?.licenseNumber}
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Trips</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">{driver?.numTrips}</span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Years</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">
              {driver?.yearsOfMembership}
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Rate</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold flex justify-center items-center gap-1">
              {driver?.rating}
              <Star className="fill-amber-300 text-transparent size-4" />
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground">Subscription</span>
          {isLoading ? (
            <Skeleton className="h-[20px] w-full mt-2 rounded-md bg-gray-200" />
          ) : (
            <span className="text-sm font-semibold">
              {driver?.subscription}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};

export default DriverCard;
