import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUploadProfile } from "@/core/services/hook/user/useUploadProfile";
import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

export function ImageUpload({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (e: boolean) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [FirstPreview, setFirstPreview] = useState<string | null>(null);
  const { mutate: UploadProfile } = useUploadProfile();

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
      //   if (FirstPreview) setPreview(FirstPreview);

      const formData = new FormData();
      formData.append("file", file);

      UploadProfile(formData);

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
        <div className="max-w-md mx-auto p-6 bg-transparent">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col justify-between items-center gap-4">
              <label className="w-full">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-white
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-primary file:text-black
                file:hover:bg-primary/80 file:cursor-pointer    
                "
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

              <button
                type="submit"
                disabled={!file}
                className="px-6 py-2 bg-primary text-black rounded-full
               disabled:bg-gray-400 
              disabled:cursor-not-allowed transition-colors"
              >
                Upload
              </button>
            </div>
          </form>
        </div>
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
