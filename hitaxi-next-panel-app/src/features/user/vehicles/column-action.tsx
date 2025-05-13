import { Button } from "@/components/ui/button";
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
import { Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import { Vehicle } from "@/core/types/vehicle";
import { useDeleteVehicle } from "@/core/services/hook/user/useDeleteVehicle";
import { VehicleEditDialog } from "./edit-dialog";

const ColumnAction = ({ row }: { row: Row<Vehicle> }) => {
  const data = row.original;
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const { mutate: DeleteVehicle, isPending } = useDeleteVehicle();

  const deleteHandler = () => {
    DeleteVehicle({ id: data.id });
    setOpen(false);
    setOpenDrop(false);
  };

  const handleDeleteClick = () => {
    setOpen(true);
    setOpenDrop(false);
  };
  const handleEditClick = () => {
    setOpenEdit(true);
    setOpenDrop(false);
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
            onClick={() => {
              navigator.clipboard.writeText(data.id).then(() => {
                toast.success("Vehicle ID copied to clipboard");
              });
            }}
          >
            Copy Vehicle ID
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            className=" hover:text-white transition-all cursor-pointer"
            onClick={handleEditClick}
          >
            Edit Vehicle
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-red-500 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
            onClick={handleDeleteClick}
          >
            Delete Vehicle
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-500 text-[22px]">
              Delete Vehicle
            </DialogTitle>
            <DialogDescription className="text-[16px]">
              Are you sure you want to
              <span className="text-red-500 font-extrabold"> delete </span>
              The the Vehicle that has
              <span className="font-bold"> {data.model} </span> Model ?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button onClick={() => setOpen(false)} disabled={isPending}>
              Cancel
            </Button>
            <Button
              onClick={deleteHandler}
              className={`bg-red-600 hover:bg-red-700 ${
                isPending && "opacity-15 cursor-wait"
              }`}
              disabled={isPending}
            >
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <VehicleEditDialog open={openEdit} setOpen={setOpenEdit} data={data} />
    </div>
  );
};

export default ColumnAction;
