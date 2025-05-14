"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import LoadingSkeleton from "../user/loading-skeleton";
import { useGetTrip } from "@/core/services/hook/trips/useGetTrip";
import { Trip } from "@/core/types/trip";
import TripParticipants from "./trip-participants";
import TripPromos from "@/core/services/hook/trips/trip-promos";
import TripVehiclePayment from "./trip-vehicle-payment";
import TripInfo from "./trip-info";

export default function TripDetail() {
  const { id } = useParams();
  const form = useForm();
  const [trip, setTrip] = useState<Trip | null>(null);
  const { mutate, isPending } = useGetTrip();

  useEffect(() => {
    if (id && typeof id === "string") {
      mutate(
        { id },
        {
          onSuccess: (data) => setTrip(data as Trip),
          onError: (error) => console.error("Failed to load trip", error),
        }
      );
    }
  }, [id, mutate]);

  if (isPending) return <LoadingSkeleton />;
  if (!trip)
    return (
      <div className="text-center mt-40 text-3xl text-red-600">
        Trip Not Found :(
      </div>
    );

  return (
    <div className="p-4 md:p-6 space-y-6 w-full max-w-4xl mx-auto">
      <TripParticipants
        driverName={trip.driverName}
        driverId={trip.driverId}
        driverProfileImgUrl={trip.driverProfileImgUrl}
        userName={trip.userName}
        userId={trip.userId}
        userProfileImgUrl={trip.userProfileImgUrl}
      />
      <Form {...form}>
        <TripInfo trip={trip} />
        <TripVehiclePayment trip={trip} />
        <TripPromos promos={trip.promos ?? []} />
      </Form>
    </div>
  );
}
