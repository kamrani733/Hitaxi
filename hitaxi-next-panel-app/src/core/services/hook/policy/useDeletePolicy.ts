"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePolicy } from "../../api/policy/policies";

export function useDeletePolicy() {
  const queryClient = useQueryClient();

  const { mutate: DeletePolicyMutation, isPending } = useMutation({
    mutationFn: (id: string) => deletePolicy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: string) => {
    const PolicyDeletePromise = new Promise((resolve, reject) => {
      DeletePolicyMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(PolicyDeletePromise, {
      loading: "Deleting Policy",
      success: () => "Policy Deleted Successfully",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 