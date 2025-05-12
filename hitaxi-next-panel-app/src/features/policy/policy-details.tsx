"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Policy } from "@/core/types/policy";
import useGetPolicy from "@/core/services/hook/policy/useGetPolicy";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface PolicyDetailsProps {
  policyId: string;
}

export default function PolicyDetails({ policyId }: PolicyDetailsProps) {
  const { policy, isLoading, isError, error } = useGetPolicy({ policyId });
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-full max-w-md" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/policy" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">Policy Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Error loading policy: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/policy" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">Policy Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-amber-50 text-amber-600">
          Policy not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/policy" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="font-medium text-lg md:text-xl">{policy.title}</h1>
            <p className="text-sm text-muted-foreground">Policy ID: {policy.id.substring(0, 8)}...</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2"
          onClick={() => router.push(`/policy/edit/${policyId}`)}
        >
          <Pencil className="h-4 w-4" /> Edit Policy
        </Button>
      </div>

      <div className="bg-white rounded-lg border p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">{policy.title}</h2>
        <div className="text-sm text-gray-500 mb-6">
          {policy.createdAt && <div>Created: {new Date(policy.createdAt).toLocaleString()}</div>}
          {policy.updatedAt && <div>Last updated: {new Date(policy.updatedAt).toLocaleString()}</div>}
        </div>
        <div className="prose max-w-none">
          <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded-md">{policy.text}</pre>
        </div>
      </div>
    </div>
  );
} 