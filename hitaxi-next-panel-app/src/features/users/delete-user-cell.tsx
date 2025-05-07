import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DialogHeader,
  DialogFooter,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteUser } from "@/core/services/hook/user/useDeleteUser";
import { User } from "@/core/types/user";
import { CheckedState } from "@radix-ui/react-checkbox";
import { Row } from "@tanstack/react-table";
import { MoreHorizontal, TriangleAlert } from "lucide-react";
import React, { useState } from "react";

const DeleteUserCell = ({ row }: { row: Row<User> }) => {
  const data = row.original;
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const [checked, setChecked] = useState(false);
  const { isPending, mutate: DeleteUser } = useDeleteUser();

  const deleteHandler = () => {
    DeleteUser({ email: data.email });
    setOpen(false);
    setOpenDrop(false);
  };

  const handleDeleteClick = () => {
    setOpen(true);
    setOpenDrop(false);
  };

  const handleCheckedChange = (checked: CheckedState) => {
    if (typeof checked == "boolean") setChecked(checked);
  };

  return (
    <div className="flex justify-center">
      <DropdownMenu open={openDrop} onOpenChange={setOpenDrop}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => navigator.clipboard.writeText(data.id)}
          >
            Copy User ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View Detail</DropdownMenuItem>
          <DropdownMenuItem
            className="text-red-500 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
            onClick={handleDeleteClick}
          >
            Delete User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-500 text-[22px]">
              Delete User
            </DialogTitle>
            <DialogDescription className="text-[16px]">
              Are you sure you want to
              <span className="text-red-500 font-extrabold"> delete </span>
              <span className="font-bold">{data.email}</span>?
            </DialogDescription>
          </DialogHeader>

          <DialogDescription>
            <div>
              <div className="text-[14px] mb-3 flex gap-2">
                <TriangleAlert className="text-red-500 size-5" /> By this
                process , all the trips , conversations , Cars and address of
                this user will be deleted
              </div>

              <div className="flex items-center space-x-2 ">
                <Checkbox
                  id="terms"
                  checked={checked}
                  onCheckedChange={handleCheckedChange}
                />
                <label
                  htmlFor="terms"
                  className=" cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Accept terms and conditions
                </label>
              </div>
            </div>
          </DialogDescription>

          <DialogFooter>
            <Button onClick={() => setOpen(false)} disabled={isPending}>
              Cancel
            </Button>
            <Button
              onClick={deleteHandler}
              className={`bg-red-600 hover:bg-red-700 ${
                isPending && "opacity-15 cursor-wait"
              }`}
              disabled={isPending || !checked}
            >
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DeleteUserCell;
