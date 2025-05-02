"use client";

import { getItem } from "@/core/utils/storage.service";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const ProtectedRoutes = ({ children }: { children: React.ReactNode }) => {
  const [isTokenExist, setIsTokenExist] = useState<boolean>(false);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const token = getItem("token");
    if (token == null) {
      router.push("/login");
    } else {
      setIsTokenExist(true);
    }
  }, [router]);

  if (isTokenExist || pathname === "/login") return <>{children}</>;
  else return <></>;
};

export default ProtectedRoutes;
