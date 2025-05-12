import PolicyForm from "@/features/policy/policy-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Policy | HiTaxi Admin",
  description: "Create a new policy for HiTaxi",
};

export default function CreatePolicyPage() {
  return (
    <div className="container py-8">
      <PolicyForm />
    </div>
  );
} 