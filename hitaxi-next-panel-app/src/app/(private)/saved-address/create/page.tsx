"use client";

import SavedAddressForm from "@/features/saved-address/saved-address-form";
import React from "react";

export default function CreateSavedAddressPage() {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Create New Saved Address</h1>
      <SavedAddressForm />
    </div>
  );
} 