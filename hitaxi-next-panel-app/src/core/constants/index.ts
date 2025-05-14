import { FileText, House, User, BookOpen, Shield, HelpCircle, MapPin, MessageCircle } from "lucide-react";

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
  {
    icon: MapPin,
    title: "Addresses",
    children: [{ title: "Saved Addresses", href: "/saved-address" }],
  },
  {
    icon: MessageCircle,
    title: "Chat",
    children: [{ title: "Conversations", href: "/chat" }],
  },
  {
    icon: Shield,
    title: "Policy",
    children: [{ title: "Policy List", href: "/policy" }],
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    children: [{ title: "FAQ List", href: "/faq" }],
  },
];
