"use client";

import useGetUser from "@/core/services/hook/user/useGetUser";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const { id } = useParams();
  const userId = id ? (id as string) : "";

  const { user } = useGetUser({ userId });

  const baseUrl = `/users/${id}`;

  const driverOptions = [
    { label: "Trips", path: baseUrl + "/trips" },
    { label: "Vehicles", path: baseUrl + "/vehicles" },
  ];
  const customerOptions = [
    { label: "Trips", path: baseUrl + "/trips" },
    { label: "Addresses", path: baseUrl + "/addresses" },
  ];

  const menuOptions = [
    { label: "Profile", path: baseUrl },
    ...(user?.isDriver ? driverOptions : customerOptions),
    { label: "Chats", path: baseUrl + "/chats" },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-5xl mx-auto shadow-xl h-14 rounded-2xl bg-white dark:bg-DarkBg1 mb-7 flex items-center px-3 space-x-2 ">
        {menuOptions.map((option) => (
          <Link
            className={`border-b-0 font-bold transition-all border-NavItem px-3 leading-14 h-full ${
              pathname === option.path && "border-b-5 text-NavItem"
            }`}
            key={option.path}
            href={option.path}
          >
            {option.label}
          </Link>
        ))}
      </div>

      <div className="max-w-5xl mx-auto rounded-2xl">{children}</div>
    </div>
  );
};

export default UserLayout;
