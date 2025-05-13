"use client";

import { Button } from "@/components/ui/button";
import { useDeleteSavedAddress } from "@/core/services/hook/saved-address/useDeleteSavedAddress";
import useGetSavedAddress from "@/core/services/hook/saved-address/useGetSavedAddress";
import { ArrowLeft, Edit, Trash } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function SavedAddressDetailsPage({
  params,
}: {
  params: { addressId: string };
}) {
  // Access addressId directly
  const addressId = params.addressId;

  const { savedAddress, isLoading, isError, error } = useGetSavedAddress({
    addressId,
  });
  const router = useRouter();
  const { mutate: deleteSavedAddress } = useDeleteSavedAddress();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this address?")) {
      deleteSavedAddress(addressId);
      // Navigate back to the list after deletion
      setTimeout(() => {
        router.push("/saved-address");
      }, 1000);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10">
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

  if (isError) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10">
        <div className="flex items-center">
          <Link href="/saved-address" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-medium">Error</h1>
        </div>
        <div className="p-4 text-red-600 bg-red-50 rounded-md">
          Failed to load address: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  if (!savedAddress) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10">
        <div className="flex items-center">
          <Link href="/saved-address" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-medium">Address Not Found</h1>
        </div>
        <p>The requested saved address could not be found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/saved-address" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-medium">{savedAddress.addressName}</h1>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/saved-address/edit/${addressId}`)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-medium">Address Name</h2>
            <p className="text-gray-600">{savedAddress.addressName}</p>
          </div>
          <div>
            <h2 className="text-lg font-medium">Address Detail</h2>
            <p className="text-gray-600">{savedAddress.addressDetail}</p>
          </div>
          <div>
            <h2 className="text-lg font-medium">Coordinates</h2>
            <p className="text-gray-600">
              Latitude: {savedAddress.lat}
              <br />
              Longitude: {savedAddress.lng}
            </p>
          </div>
          <div>
            <h2 className="text-lg font-medium">Place ID</h2>
            <p className="text-gray-600 break-all">{savedAddress.placeId}</p>
          </div>
        </div>
        <div className="h-[300px] bg-gray-100 rounded-md flex items-center justify-center">
          <p className="text-gray-500">Map Preview (Not implemented)</p>
        </div>
      </div>
    </div>
  );
} 