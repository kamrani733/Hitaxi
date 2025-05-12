"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

export function Header() {
  return (
    <div className="flex flex-wrap md:flex-nowrap gap-3 items-center justify-between py-4">
      <div>
        <h1 className="font-medium text-lg md:text-xl">Policies</h1>
        <p className="text-sm text-muted-foreground">
          Manage app policies and agreements
        </p>
      </div>
      
      <div className="flex gap-3 items-center w-full md:w-auto">
        <Input
          placeholder="Search..."
          className="h-9 md:w-[200px] lg:w-[250px]"
        />
        
        <Link href="/policy/create">
          <Button size="sm" className="h-9">
            <Plus className="h-4 w-4 mr-1" />
            Add New
          </Button>
        </Link>
      </div>
    </div>
  );
} 