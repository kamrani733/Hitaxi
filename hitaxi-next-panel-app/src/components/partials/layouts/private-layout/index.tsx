import React from "react";
import SideBar from "./sidebar";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex bg-pimaryBg">
      <SideBar />
      {children}
    </div>
  );
};

export default PrivateLayout;
