import { FileText, House, User } from "lucide-react";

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
    icon: User,
    title: "Users",
    children: [{ title: "Users List", href: "/users" }],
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
