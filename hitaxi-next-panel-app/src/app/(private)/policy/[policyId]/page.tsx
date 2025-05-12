"use client";

import PolicyDetails from "@/features/policy/policy-details";
import React from "react";

interface PolicyDetailsPageProps {
  params: {
    policyId: string;
  };
}

export default function PolicyDetailsPage({ params }: PolicyDetailsPageProps) {
  // Access params directly for now, as React.use may require additional setup
  const { policyId } = params;

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <PolicyDetails policyId={policyId} />
    </div>
  );
} 