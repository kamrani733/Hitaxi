"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPolicy } from "../../api/policy/policies";
import { toast } from "sonner";

type PolicyData = {
  title: string;
  text: string;
};

export function useCreatePolicy() {
  const queryClient = useQueryClient();

  const { mutate: CreatePolicyMutation, isPending } = useMutation({
    mutationFn: (data: PolicyData) => createPolicy(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (data: PolicyData) => {
    const PolicyCreatePromise = new Promise((resolve, reject) => {
      CreatePolicyMutation(data, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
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