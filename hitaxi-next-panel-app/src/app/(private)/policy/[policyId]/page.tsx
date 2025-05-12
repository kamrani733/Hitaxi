"use client";

import PolicyDetails from "@/features/policy/policy-details";
import React from "react";

interface PolicyDetailsPageProps {
  params: Promise<{
    policyId: string;
  }>;
}

export default function PolicyDetailsPage({ params }: PolicyDetailsPageProps) {
  const unwrappedParams = React.use(params);
  const { policyId } = unwrappedParams;

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <PolicyDetails policyId={policyId} />
    </div>
  );
} 