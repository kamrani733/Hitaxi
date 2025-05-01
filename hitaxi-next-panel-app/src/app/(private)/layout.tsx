import PrivateLayout from "@/components/partials/layouts/private-layout";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return <PrivateLayout>{children}</PrivateLayout>;
}
