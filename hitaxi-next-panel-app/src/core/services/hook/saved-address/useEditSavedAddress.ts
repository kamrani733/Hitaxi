"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSavedAddress } from "../../api/saved-address/savedAddresses";
import { toast } from "sonner";
import { EditSavedAddressParams, MutationCallbacks } from "@/core/types/savedAddress";

export function useEditSavedAddress() {
  const queryClient = useQueryClient();

  const { mutate: EditSavedAddressMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditSavedAddressParams) => updateSavedAddress(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedAddresses"] });
    },
    onError: (err) => {
      console.error("Edit saved address error:", err);
    },
  });

  const mutate = (params: EditSavedAddressParams, callbacks?: MutationCallbacks) => {
    const savedAddressEditPromise = new Promise((resolve, reject) => {
      try {
        EditSavedAddressMutation(params, {
          onSuccess: (result) => {
            console.log("Edit successful:", result);
            if (callbacks?.onSuccess) callbacks.onSuccess(result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Edit error in promise:", error);
            if (callbacks?.onError) callbacks.onError(error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in edit mutation:", error);
        reject(error);
      }
    });

    toast.promise(savedAddressEditPromise, {
      loading: "Updating Saved Address...",
      success: "Saved Address Updated Successfully!",
      error: (err) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return savedAddressEditPromise;
  };

  return { mutate, isPending };
} 