"use client";

import SavedAddressForm from "@/features/saved-address/saved-address-form";
import useGetSavedAddress from "@/core/services/hook/saved-address/useGetSavedAddress";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function EditSavedAddressPage({
  params,
}: {
  params: { addressId: string };
}) {
  // Access addressId directly
  const addressId = params.addressId;
  
  const { savedAddress, isLoading, isError, error } = useGetSavedAddress({
    addressId,
  });

  if (isLoading) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="flex items-center">
          <Link href="/saved-address" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <Skeleton className="h-10 w-64" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !savedAddress) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="flex items-center">
          <Link href="/saved-address" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-medium">Error</h1>
        </div>
        <div className="p-4 text-red-600 bg-red-50 rounded-md">
          Failed to load address: {error?.message || "Address not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Edit Saved Address</h1>
      <SavedAddressForm isEditing initialData={savedAddress} />
    </div>
  );
} 