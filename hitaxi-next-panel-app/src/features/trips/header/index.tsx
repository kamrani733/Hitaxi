import * as React from "react";
import { PerPageSelect } from "./page-size-selector";
import { StatusFilterSelect } from "./status-select";
import { TypeFilterSelect } from "./type-select";
import { DateRangePicker } from "./date-range";

export function Header() {
  return (
    <div className="flex mb-0 gap-5">
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Show Per Page</h1>
        <PerPageSelect />
      </div>
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Filter By Trip Status</h1>
        <StatusFilterSelect />
      </div>
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Filter By Trip Type</h1>
        <TypeFilterSelect />
      </div>
      <div className="flex flex-col gap-2  items-start text-[12px]">
        <h1 className="ml-1">Filter By Trip Type</h1>
        <DateRangePicker />
      </div>
    </div>
  );
}
