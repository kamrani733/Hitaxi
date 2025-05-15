"use client";

import PolicyForm from "@/features/policy/policy-form";
import React from "react";

export default function CreatePolicyPage() {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Create New Policy</h1>
      <PolicyForm />
    </div>
  );
} 