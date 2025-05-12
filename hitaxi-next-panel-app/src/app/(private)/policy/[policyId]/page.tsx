"use client";

import PolicyDetails from "@/features/policy/policy-details";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policy | HiTaxi Admin",
  description: "View policy details",
};

interface PolicyDetailsPageProps {
  params: {
    policyId: string;
  };
}

export default function PolicyDetailsPage({ params }: PolicyDetailsPageProps) {
  // Access params directly for now, as React.use may require additional setup
  const { policyId } = params;

  return (
    <div className="container py-8">
      <PolicyDetails policyId={policyId} />
    </div>
  );
} 