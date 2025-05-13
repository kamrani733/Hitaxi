"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateSavedAddress } from "@/core/services/hook/saved-address/useCreateSavedAddress";
import { useEditSavedAddress } from "@/core/services/hook/saved-address/useEditSavedAddress";
import { SavedAddressFormData } from "@/core/types/savedAddress";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

const formSchema = z.object({
  addressName: z.string().min(1, { message: "Address name is required" }),
  addressDetail: z.string().min(1, { message: "Address detail is required" }),
  lat: z.string().min(1, { message: "Latitude is required" }),
  lng: z.string().min(1, { message: "Longitude is required" }),
  placeId: z.string().min(1, { message: "Place ID is required" }),
});

type SavedAddressFormProps = {
  isEditing?: boolean;
  initialData?: {
    id: string;
    addressName: string;
    addressDetail: string;
    lat: string;
    lng: string;
    placeId: string;
  };
};

export default function SavedAddressForm({ isEditing, initialData }: SavedAddressFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: createSavedAddress, isPending: isCreating } = useCreateSavedAddress();
  const { mutate: editSavedAddress, isPending: isUpdating } = useEditSavedAddress();

  const form = useForm<SavedAddressFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      addressName: initialData?.addressName || "",
      addressDetail: initialData?.addressDetail || "",
      lat: initialData?.lat || "",
      lng: initialData?.lng || "",
      placeId: initialData?.placeId || "",
    },
  });

  const onSubmit = async (values: SavedAddressFormData) => {
    setIsSubmitting(true);
    
    try {
      if (initialData) {
        console.log("Editing saved address:", initialData.id, values);
        await editSavedAddress(
          {
            id: initialData.id,
            data: values,
          }
        );
      } else {
        console.log("Creating saved address:", values);
        await createSavedAddress(values);
      }
      
      // Wait a short time for toast notifications to be seen
      setTimeout(() => {
        // Only redirect on success
        router.push("/saved-address");
      }, 1000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setIsSubmitting(false);
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/saved-address" className="mr-2">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="addressName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address Name</FormLabel>
                <FormControl>
                  <Input placeholder="Home, Work, etc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="addressDetail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address Detail</FormLabel>
                <FormControl>
                  <Input placeholder="Full address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="lat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Latitude</FormLabel>
                  <FormControl>
                    <Input placeholder="Latitude" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lng"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Longitude</FormLabel>
                  <FormControl>
                    <Input placeholder="Longitude" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="placeId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Place ID</FormLabel>
                <FormControl>
                  <Input placeholder="Google Place ID" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update Address" : "Create Address"}
          </Button>
        </form>
      </Form>
    </div>
  );
} 