"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { removeItem } from "@/core/utils/storage.service";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const LogoutBT = () => {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const logOutHandler = () => {
    router.push("login");
    removeItem("token");
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className=" absolute bottom-10 right-10 cursor-pointer transition-all flex items-center gap-2 text-red-600"
      >
        <h2 className="mb-1">Log Out</h2>
        <LogOut className="size-6" />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-500">Log Out</DialogTitle>
            <DialogDescription>
              Are you Sure That You Want to Logout ?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              onClick={logOutHandler}
              className="bg-red-600 hover:bg-red-700"
            >
              Log Out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LogoutBT;
