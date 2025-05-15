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
import dynamic from "next/dynamic";
import { useEditVehicle } from "@/core/services/hook/user/useEditVehicle";
import AvatarImg from "@/components/ui/avatar-img";
import { ImageUpload } from "../image-upload";
import { SquarePen } from "lucide-react";

const Select = dynamic(
  () => import("@/components/ui/select").then((mod) => mod.Select),
  { ssr: false }
);
const SelectContent = dynamic(
  () => import("@/components/ui/select").then((mod) => mod.SelectContent),
  { ssr: false }
);
const SelectItem = dynamic(
  () => import("@/components/ui/select").then((mod) => mod.SelectItem),
  { ssr: false }
);
const SelectTrigger = dynamic(
  () => import("@/components/ui/select").then((mod) => mod.SelectTrigger),
  { ssr: false }
);
const SelectValue = dynamic(
  () => import("@/components/ui/select").then((mod) => mod.SelectValue),
  { ssr: false }
);

const vehicleSchema = z.object({
  id: z.string().optional(),
  vehicleImgUrl: z.string().optional(),
  plateNum: z.string().min(1, "Plate number is required"),
  vehicleType: z.number().min(0).max(4),
  status: z.number().min(0).max(2),
  model: z.string().min(1, "Model is required"),
});

type VehicleFormData = z.infer<typeof vehicleSchema>;

type VehicleEditDialogProps = {
  data: VehicleFormData;
  open: boolean;
  setOpen: (e: boolean) => void;
};

export function VehicleEditDialog({
  data,
  open,
  setOpen,
}: VehicleEditDialogProps) {
  const form = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      plateNum: data.plateNum,
      vehicleType: data.vehicleType,
      status: data.status,
      model: data.model,
    },
  });

  const [isFormDirty, setIsFormDirty] = useState(false);
  const [preview, setPreview] = useState("");
  const [openUpload, setOpenUpload] = useState(false);
  const formValues = form.watch();

  const { mutate: EditVehicle } = useEditVehicle();

  useEffect(() => {
    setIsFormDirty(
      Object.keys(formValues).some(
        (key) =>
          formValues[key as keyof VehicleFormData] !==
          data[key as keyof VehicleFormData]
      )
    );
  }, [formValues, data]);

  const onSubmit = (formData: VehicleFormData) => {
    if (data.id) EditVehicle({ id: data.id, newData: formData });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit vehicle</DialogTitle>
          <DialogDescription>
            Make changes to the vehicle details here. Click save when you are
            done.
          </DialogDescription>
        </DialogHeader>

        <AvatarImg
          src={
            preview ? preview : data.vehicleImgUrl || "/svg/users/avatar.svg"
          }
          width={160}
          height={160}
          extraClasses="mb-4 shadow-lg mx-auto"
        />

        <Button
          onClick={() => {
            setOpenUpload(true);
          }}
          className="mt-2 mb-3"
        >
          Edit Image <SquarePen />
        </Button>

        <ImageUpload
          open={openUpload}
          setOpen={setOpenUpload}
          setPreview={setPreview}
          id={data.id ? data.id : ""}
          type="vehicle"
        />

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 py-4"
          >
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Model</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Mercedes78"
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
              name="plateNum"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right text-[13px]">
                    Plate Number
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="АС9213ОЕ"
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
              name="vehicleType"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Vehicle Type</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value.toString()}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Sedan</SelectItem>
                        <SelectItem value="1">SUV</SelectItem>
                        <SelectItem value="2">Truck</SelectItem>
                        <SelectItem value="3">Van</SelectItem>
                        <SelectItem value="4">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="col-span-3 col-start-2" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Status</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value.toString()}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Active</SelectItem>
                        <SelectItem value="1">InRepair</SelectItem>
                        <SelectItem value="2">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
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
