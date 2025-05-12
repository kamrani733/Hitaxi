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
    const PolicyEditPromise = new Promise((resolve, reject) => {
      EditPolicyMutation(params, {
        onSuccess: (result) => {
          if (callbacks?.onSuccess) callbacks.onSuccess(result);
          resolve(result);
        },
        onError: (error: Error) => {
          if (callbacks?.onError) callbacks.onError(error);
          reject(error);
        },
      });
    });

    toast.promise(PolicyEditPromise, {
      loading: "Updating Policy",
      success: () => "Policy Updated Successfully",
      error: (err) => `Update failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 