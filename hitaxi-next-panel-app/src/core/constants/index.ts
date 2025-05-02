import { FileText, House } from "lucide-react";

export const NavItems = [
  {
    icon: House,
    title: "Home",
    children: [
      { title: "Dashboard", href: "/dashboard" },
      { title: "Analytics", href: "/analytics" },
    ],
  },
  {
    icon: FileText,
    title: "Other",
    children: [
      { title: "Dashboard", href: "/dashboard" },
      { title: "Analytics", href: "/analytics" },
    ],
  },
];
