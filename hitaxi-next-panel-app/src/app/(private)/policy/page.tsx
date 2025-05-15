"use client";

import PolicyTable from "@/features/policy/policy-table";
import { Header } from "@/features/policy/header";
import { useState } from "react";

export default function PolicyPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <PolicyTable searchTerm={searchTerm} />
    </div>
  );
} 