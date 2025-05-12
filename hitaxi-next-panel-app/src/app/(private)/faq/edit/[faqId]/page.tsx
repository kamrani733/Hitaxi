"use client";

import FAQForm from "@/features/faq/faq-form";
import useGetFAQ from "@/core/services/hook/faq/useGetFAQ";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

interface EditFAQPageProps {
  params: {
    faqId: string;
  };
}

export default function EditFAQPage({ params }: EditFAQPageProps) {
  // Properly unwrap params using React.use()
  const unwrappedParams = React.use(Promise.resolve(params));
  const { faqId } = unwrappedParams;
  
  const { faq, isLoading } = useGetFAQ({ faqId });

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

  if (!faq) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          FAQ not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Edit FAQ</h1>
      <FAQForm
        isEditing
        initialData={{
          id: faqId,
          question: faq.question,
          answer: faq.answer,
          keyword: faq.keyword
        }}
      />
    </div>
  );
} 