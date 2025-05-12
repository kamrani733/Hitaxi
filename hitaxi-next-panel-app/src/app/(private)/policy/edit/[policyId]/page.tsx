"use client";

import PolicyForm from "@/features/policy/policy-form";
import useGetPolicy from "@/core/services/hook/policy/useGetPolicy";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

interface EditPolicyPageProps {
  params: Promise<{
    policyId: string;
  }>;
}

export default function EditPolicyPage({ params }: EditPolicyPageProps) {
  const unwrappedParams = React.use(params);
  const { policyId } = unwrappedParams;
  
  const { policy, isLoading } = useGetPolicy({ policyId });

  if (isLoading) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="space-y-6">
          <Skeleton className="h-8 w-[200px]" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-10 w-[100px]" />
        </div>
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Policy not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Edit Policy</h1>
      <PolicyForm
        isEditing
        initialData={{
          id: policyId,
          title: policy.title,
          text: policy.text
        }}
      />
    </div>
  );
} 