"use client";

import { NavItems } from "@/core/constants";
import { NavItem } from "./nav-item";
import { cn } from "@/lib/utils";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { NavigationItemSelector } from "@/core/icons";
import { useState } from "react";
import { TypingAnimation } from "@/components/magicui/typing-animation";

const Navigation = () => {
  const pathName = usePathname();
  const router = useRouter();
  const [openItem, setOpenItem] = useState("");

  return (
    <div className="flex items-center w-full flex-col gap-4 pl-3 pr-2">
      <NavItem setOpenItem={setOpenItem} openItem={openItem}>
        {NavItems.map(({ children, icon, title }) => (
          <div className=" w-full" key={title}>
            <AccordionItem value={title} className="mt-0.5 relative">
              <div className="absolute top-[3px] -left-3">
                <NavigationItemSelector
                  className={`transition-all duration-400 ${
                    openItem === title ? " w-[6px]" : "w-0"
                  }`}
                />
              </div>

              <AccordionTrigger
                dropDownSvgClassName="-mt-0.5"
                className=" rounded-[8px] py-3 px-2 transition-all data-[state=open]:bg-NavItemBg data-[state=open]:!text-NavItem dark:data-[state=open]:!bg-DarkBgNav text-Dark1 dark:text-DarkText"
                icon={icon}
              >
                {title}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col pl-6 pt-3 gap-6">
                {children.map(({ title, href }) => (
                  <div
                    onClick={() => router.push(href)}
                    key={title}
                    className={cn(
                      "text-Dark1 dark:text-DarkText cursor-pointer",
                      {
                        "text-NavItem": pathName == href,
                      }
                    )}
                  >
                    <TypingAnimation
                      duration={60}
                      className="font-normal m-0 p-0 text-[14px]"
                    >
                      {title}
                    </TypingAnimation>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </div>
        ))}
      </NavItem>
    </div>
  );
};

export default Navigation;
