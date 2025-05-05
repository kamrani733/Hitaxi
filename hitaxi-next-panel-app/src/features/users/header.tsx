import * as React from "react";
import { PerPageSelect } from "./page-size-selector";

export function Header() {
  return (
    <div className="flex justify-end mb-5">
      <PerPageSelect />
    </div>
  );
}
