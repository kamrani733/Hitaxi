"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePolicy } from "../../api/policy/policies";
import { toast } from "sonner";
import { EditPolicyParams, MutationCallbacks } from "@/core/types/policy";

export function useEditPolicy() {
  const queryClient = useQueryClient();

  const { mutate: EditPolicyMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditPolicyParams) => updatePolicy(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
    onError: (err) => {
      console.error("Edit policy error:", err);
    },
  });

  const mutate = (params: EditPolicyParams, callbacks?: MutationCallbacks) => {
    const policyEditPromise = new Promise((resolve, reject) => {
      try {
        EditPolicyMutation(params, {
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

    toast.promise(policyEditPromise, {
      loading: "Updating Policy...",
      success: "Policy Updated Successfully!",
      error: (err) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return policyEditPromise;
  };

  return { mutate, isPending };
} 