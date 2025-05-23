import Image from "next/image";
import React from "react";
import Navigation from "./navigation";
import LogoutBT from "./logout-button";

const SideBar = () => {
  return (
    <div className="h-screen w-[218px] bg-white dark:bg-DarkBg1 fixed flex flex-col items-center pt-13 gap-13">
      <Image src={"/favicon.png"} width={100} height={100} alt="" />
      <Navigation />
      <LogoutBT />
    </div>
  );
};

export default SideBar;
