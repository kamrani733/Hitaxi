"use client";

import FAQDetails from "@/features/faq/faq-details";
import React from "react";

interface FAQDetailsPageProps {
  params: {
    faqId: string;
  };
}

export default function FAQDetailsPage({ params }: FAQDetailsPageProps) {
  // Access params directly instead of using React.use() in client component
  const faqId = params.faqId;

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <FAQDetails faqId={faqId} />
    </div>
  );
} 