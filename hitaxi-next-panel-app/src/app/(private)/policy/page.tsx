import PolicyTable from "@/features/policy/policy-table";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies | HiTaxi Admin",
  description: "Manage policies for HiTaxi",
};

export default function PolicyPage() {
  return (
    <div className="container p-8">
      <PolicyTable />
    </div>
  );
} 