import * as React from "react";
import { PerPageSelect } from "./page-size-selector";
import { RoleFilterSelect } from "./role-select";

export function Header() {
  return (
    <div className="flex justify-start mb-5 gap-5">
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Show Per Page</h1>
        <PerPageSelect />
      </div>
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Filter By Role</h1>
        <RoleFilterSelect />
      </div>
    </div>
  );
}
