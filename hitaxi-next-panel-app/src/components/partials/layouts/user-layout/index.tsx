"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { usePathname } from "next/navigation";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  const menuOptions = [
    { label: "Home", path: "/" },
    { label: "About", path: "/users" },
    { label: "Services", path: "/services" },
    { label: "Contact", path: "/contact" },
  ];

  const Button = ({ children, isSelected, onClick }: any) => (
    <button
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
        isSelected
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-5xl mx-auto shadow-xl h-16 rounded-2xl bg-white mb-7 flex items-center px-3 space-x-2">
        {menuOptions.map((option) => (
          <Button key={option.path} isSelected={pathname === option.path}>
            {option.label}
          </Button>
        ))}
      </div>
      {children}
    </div>
  );
};

export default UserLayout;
