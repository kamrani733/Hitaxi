"use client";

import FAQTable from "@/features/faq/faq-table";
import { Header } from "@/features/faq/header";
import { useState } from "react";

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <FAQTable searchTerm={searchTerm} />
    </div>
  );
} 