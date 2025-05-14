"use client";

import React, { useState } from "react";
import PolicyTable from "./policy-table";
import { Header } from "./header";

const PolicyPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Policy List</h1>
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <PolicyTable searchTerm={searchTerm} />
    </div>
  );
};

export default PolicyPage;
