"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FAQ } from "@/core/types/faq";
import useGetFAQ from "@/core/services/hook/faq/useGetFAQ";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface FAQDetailsProps {
  faqId: string;
}

export default function FAQDetails({ faqId }: FAQDetailsProps) {
  const { faq, isLoading, isError, error } = useGetFAQ({ faqId });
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
          <Link href="/faq" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">FAQ Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Error loading FAQ: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  if (!faq) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/faq" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">FAQ Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-amber-50 text-amber-600">
          FAQ not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/faq" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-medium">FAQ Details</h1>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2"
          onClick={() => router.push(`/faq/edit/${faqId}`)}
        >
          <Pencil className="h-4 w-4" /> Edit FAQ
        </Button>
      </div>

      <div className="bg-white rounded-lg border p-6 shadow-sm">
        <div className="mb-4">
          <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-800 text-xs font-medium">
            {faq.keyword}
          </span>
        </div>
        
        <h2 className="text-2xl font-semibold mb-4">{faq.question}</h2>
        
        <div className="prose max-w-none">
          <p className="whitespace-pre-wrap text-gray-700">{faq.answer}</p>
        </div>
        
        {/* <div className="mt-6 text-sm text-gray-500">
          <div>ID: {faq.id}</div>
        </div> */}
      </div>
    </div>
  );
} 