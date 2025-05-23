import React from "react";
import SideBar from "./sidebar";
import { ModeToggle } from "../../components/theme-toggle";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <SideBar />
      <div className="flex bg-pimaryBg dark:bg-DarkBg dark:text-DarkText min-h-screen pl-[218px]">
        {children}
      </div>
      <div className="absolute right-5 top-[35px]">
        <ModeToggle />
      </div>
    </div>
  );
};

export default PrivateLayout;
