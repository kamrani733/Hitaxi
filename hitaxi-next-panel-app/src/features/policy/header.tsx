"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";

interface HeaderProps {
  searchTerm: string;
}

export const Header = ({ searchTerm }: HeaderProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchTerm);
  const debouncedValue = useDebounce(value, 500);

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  useEffect(() => {
    const query = createQueryString("search", debouncedValue);
    router.push(`?${query}`);
  }, [debouncedValue, createQueryString, router]);

  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Search policies..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-8 w-[150px] lg:w-[250px]"
        />
      </div>
      <Button asChild>
        <Link href="/policy/create">
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Link>
      </Button>
    </div>
  );
}; 