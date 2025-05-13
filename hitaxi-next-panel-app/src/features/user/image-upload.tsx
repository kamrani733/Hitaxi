import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUploadProfile } from "@/core/services/hook/user/useUploadProfile";
import { useUploadVehicle } from "@/core/services/hook/user/useUploadVehicle";
import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

export function ImageUpload({
  open,
  id,
  setOpen,
  setPreview,
  type,
}: {
  open: boolean;
  id: string;
  type?: "vehicle";
  setOpen: (e: boolean) => void;
  setPreview: (e: string) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [FirstPreview, setFirstPreview] = useState<string | null>(null);
  const { mutate: UploadProfile } = useUploadProfile();
  const { mutate: UploadVehicle } = useUploadVehicle();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const previewUrl = URL.createObjectURL(selectedFile);
      setFirstPreview(previewUrl);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (file) {
      if (FirstPreview) setPreview(FirstPreview);

      const formData = new FormData();
      formData.append("file", file);

      if (type === "vehicle") {
        UploadVehicle({ formData, id });
      } else UploadProfile({ formData, userId: id });

      setOpen(false);
    }
  };

  useEffect(() => {
    return () => {
      if (FirstPreview) {
        URL.revokeObjectURL(FirstPreview);
      }
    };
  }, [FirstPreview]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Image</DialogTitle>
        </DialogHeader>
        <div className="w-full p-6 bg-transparent">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col justify-between items-center gap-4">
              <label className="w-full">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full cursor-pointer"
                />
              </label>

              {FirstPreview && (
                <div className="relative w-full max-w-xs">
                  <Image
                    src={FirstPreview}
                    width={100}
                    height={100}
                    alt={"Preview"}
                    className="w-full h-auto rounded-lg object-cover"
                  />
                </div>
              )}
            </div>
            <DialogFooter>
              <Button disabled={!file} type="submit">
                Upload Image
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
