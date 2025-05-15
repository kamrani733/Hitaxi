"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AddressUpdate } from "@/core/types/address";
import { EditAddress } from "../../api/user/edit-address";

type propType = { id: string; newData: AddressUpdate };

export function useEditAddress() {
  const queryClient = useQueryClient();

  const { mutate: UpdateAdderssMutation, isPending } = useMutation({
    mutationFn: ({ id, newData }: propType) => EditAddress({ id, newData }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userAddress"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = ({ id, newData }: propType) => {
    const AddressUpdatePromise = new Promise((resolve, reject) => {
      UpdateAdderssMutation(
        { id, newData },
        {
          onSuccess: (result) => resolve(result),
          onError: (error) => reject(error),
        }
      );
    });

    toast.promise(AddressUpdatePromise, {
      loading: "Updating Address",
      success: () => "Address Updated Successfully ",
      error: (err) => `Update failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
