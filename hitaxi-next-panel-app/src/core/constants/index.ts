import { FileText, House, User } from "lucide-react";

export const NavItems = [
  {
    icon: House,
    title: "Home",
    children: [{ title: "Dashboard", href: "/dashboard" }],
  },
  {
    icon: User,
    title: "Users",
    children: [{ title: "Users List", href: "/users" }],
  },
  {
    icon: FileText,
    title: "Trips",
    children: [{ title: "Trips List", href: "/trips" }],
  },
];
