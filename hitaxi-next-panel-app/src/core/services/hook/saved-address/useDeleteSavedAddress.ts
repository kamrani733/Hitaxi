"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteSavedAddress } from "../../api/saved-address/savedAddresses";

export function useDeleteSavedAddress() {
  const queryClient = useQueryClient();

  const { mutate: DeleteSavedAddressMutation, isPending } = useMutation({
    mutationFn: (id: string) => deleteSavedAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedAddresses"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: string) => {
    const SavedAddressDeletePromise = new Promise((resolve, reject) => {
      DeleteSavedAddressMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(SavedAddressDeletePromise, {
      loading: "Deleting Saved Address",
      success: () => "Saved Address Deleted Successfully",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 