"use client";

import PolicyForm from "@/features/policy/policy-form";
import useGetPolicy from "@/core/services/hook/policy/useGetPolicy";
import { Skeleton } from "@/components/ui/skeleton";

interface EditPolicyPageProps {
  params: {
    policyId: string;
  };
}

export default function EditPolicyPage({ params }: EditPolicyPageProps) {
  const { policyId } = params;
  const { policy, isLoading } = useGetPolicy({ policyId });

  if (isLoading) {
    return (
      <div className="container py-8 space-y-6">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-10 w-[100px]" />
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="container py-8">
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Policy not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <PolicyForm
        isEditing
        initialData={{
          id: policyId,
          title: policy.title,
          text: policy.text,
        }}
      />
    </div>
  );
} 