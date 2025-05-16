import React from "react";
import SideBar from "./sidebar";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SideBar />
      <div className="flex bg-pimaryBg min-h-screen pl-[218px]">{children}</div>
    </>
  );
};

export default PrivateLayout;
