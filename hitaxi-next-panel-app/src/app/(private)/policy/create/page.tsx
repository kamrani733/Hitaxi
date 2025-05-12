import PolicyForm from "@/features/policy/policy-form";
import { Metadata } from "next";


export default function CreatePolicyPage() {
  return (
    <div className="container p-8">
      <PolicyForm />
    </div>
  );
} 