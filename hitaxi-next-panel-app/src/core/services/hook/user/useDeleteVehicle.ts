"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DeleteVehicle } from "../../api/user/delete-vehicle";

export function useDeleteVehicle() {
  const queryClient = useQueryClient();

  const { mutate: DeleteVehicleMutation, isPending } = useMutation({
    mutationFn: ({ id }: { id: string }) => DeleteVehicle({ id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userVehicles"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: { id: string }) => {
    const VehicleDeletePromise = new Promise((resolve, reject) => {
      DeleteVehicleMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(VehicleDeletePromise, {
      loading: "Deleting Vehicle",
      success: () => "Vehicle Deleted Successfully ",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
