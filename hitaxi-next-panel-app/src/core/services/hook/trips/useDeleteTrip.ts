"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DeleteTrip } from "../../api/trip/delete-trip";

export function useDeleteTrip({ queryKey }: { queryKey: string }) {
  const queryClient = useQueryClient();

  const { mutate: DeleteTripMutation, isPending } = useMutation({
    mutationFn: ({ id }: { id: string }) => DeleteTrip({ id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: { id: string }) => {
    const TripDeletePromise = new Promise((resolve, reject) => {
      DeleteTripMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(TripDeletePromise, {
      loading: "Deleting Trip",
      success: () => "Trip Deleted Successfully ",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
