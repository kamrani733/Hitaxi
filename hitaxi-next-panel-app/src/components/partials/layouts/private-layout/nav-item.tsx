"use client";

import { Accordion } from "@/components/ui/accordion";
import React from "react";

export function NavItem({
  children,
  setOpenItem,
  openItem,
}: {
  children: React.ReactNode;
  setOpenItem: (val: string) => void;
  openItem: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-[100%] flex items-center flex-col "
      onValueChange={(val) => {
        setOpenItem(val);
      }}
      value={openItem}
    >
      {children}
    </Accordion>
  );
}
