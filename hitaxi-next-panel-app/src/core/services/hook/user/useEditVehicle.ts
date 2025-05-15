"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Vehicle } from "@/core/types/vehicle";
import { EditVehicle } from "../../api/user/edit-vehicle";

type propType = {
  id: string;
  newData: Pick<Vehicle, "plateNum" | "status" | "model" | "vehicleType">;
};

export function useEditVehicle() {
  const queryClient = useQueryClient();

  const { mutate: UpdateVehicleMutation, isPending } = useMutation({
    mutationFn: ({ id, newData }: propType) => EditVehicle({ id, newData }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userVehicles"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = ({ id, newData }: propType) => {
    const VehicleUpdatePromise = new Promise((resolve, reject) => {
      UpdateVehicleMutation(
        { id, newData },
        {
          onSuccess: (result) => resolve(result),
          onError: (error) => reject(error),
        }
      );
    });

    toast.promise(VehicleUpdatePromise, {
      loading: "Updating Vehicle",
      success: () => "Vehicle Updated Successfully ",
      error: (err) => `Update failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
