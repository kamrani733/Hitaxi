"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const { id } = useParams();

  const baseUrl = `/users/${id}`;
  const menuOptions = [
    { label: "Profile", path: baseUrl },
    { label: "Trips", path: baseUrl + "/trips" },
    { label: "Addresses", path: baseUrl + "/addresses" },
    { label: "Vehicles", path: baseUrl + "/vehicles" },
    { label: "Chats", path: baseUrl + "/chats" },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-5xl mx-auto shadow-xl h-14 rounded-2xl bg-white mb-7 flex items-center px-3 space-x-2 ">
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
