"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPolicy } from "../../api/policy/policies";
import { toast } from "sonner";
import { CreatePolicyData, MutationCallbacks } from "@/core/types/policy";

export function useCreatePolicy() {
  const queryClient = useQueryClient();

  const { mutate: CreatePolicyMutation, isPending } = useMutation({
    mutationFn: (data: CreatePolicyData) => createPolicy(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
    onError: (err) => {
      console.error("Create policy error:", err);
    },
  });

  const mutate = (data: CreatePolicyData, callbacks?: MutationCallbacks) => {
    const PolicyCreatePromise = new Promise((resolve, reject) => {
      CreatePolicyMutation(data, {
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

    toast.promise(PolicyCreatePromise, {
      loading: "Creating Policy",
      success: () => "Policy Created Successfully",
      error: (err) => `Creation failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 