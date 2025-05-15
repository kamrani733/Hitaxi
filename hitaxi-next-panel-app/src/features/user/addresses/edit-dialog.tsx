"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { useEditAddress } from "@/core/services/hook/user/useEditAddress";

const addressSchema = z.object({
  id: z.string().min(1, "ID is required"),
  addressName: z.string().min(1, "Address name is required"),
  addressDetail: z.string().min(1, "Address detail is required"),
  lat: z
    .string()
    .regex(/^-?\d*\.?\d+$/, "Latitude must be a valid number")
    .transform((val) => val),
  lng: z
    .string()
    .regex(/^-?\d*\.?\d+$/, "Longitude must be a valid number")
    .transform((val) => val),
  placeId: z.string().min(1, "Place ID is required"),
});

type AddressFormData = z.infer<typeof addressSchema>;

type AddressDialogProps = {
  data: AddressFormData;
  open: boolean;
  setOpen: (e: boolean) => void;
};

export function EditDialog({ data, open, setOpen }: AddressDialogProps) {
  const { mutate: UpdateAddress } = useEditAddress();
  const form = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      id: data.id,
      addressName: data.addressName,
      addressDetail: data.addressDetail,
      lat: data.lat,
      lng: data.lng,
      placeId: data.placeId,
    },
  });

  const [isFormDirty, setIsFormDirty] = useState(false);
  const formValues = form.watch();

  useEffect(() => {
    const initialValues = {
      id: data.id,
      addressName: data.addressName,
      addressDetail: data.addressDetail,
      lat: data.lat,
      lng: data.lng,
      placeId: data.placeId,
    };

    const hasChanges = Object.keys(formValues).some(
      (key) =>
        formValues[key as keyof AddressFormData] !==
        initialValues[key as keyof AddressFormData]
    );

    setIsFormDirty(hasChanges);
  }, [formValues, data]);

  const onSubmit = (formData: AddressFormData) => {
    const output = {
      AddressName: formData.addressName,
      AddressDetail: formData.addressDetail,
      Lat: formData.lat,
      Lng: formData.lng,
      PlaceId: formData.placeId,
    };
    console.log(output);
    UpdateAddress({ id: formData.id, newData: output });

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit address</DialogTitle>
          <DialogDescription>
            Make changes to the address here. Click save when you are done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 py-4"
          >
            <FormField
              control={form.control}
              name="addressName"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Home"
                      className="col-span-3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="addressDetail"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Detail</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="123 Main St"
                      className="col-span-3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lat"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Latitude</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="89.0"
                      className="col-span-3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lng"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Longitude</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="90.01"
                      className="col-span-3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="placeId"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Place ID</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="dsihfk99hfhd@u##4355211"
                      className="col-span-3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={!isFormDirty}>
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
