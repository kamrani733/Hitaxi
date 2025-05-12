"use client";

import FAQForm from "@/features/faq/faq-form";
import React from "react";

export default function CreateFAQPage() {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Create New FAQ</h1>
      <FAQForm />
    </div>
  );
} 