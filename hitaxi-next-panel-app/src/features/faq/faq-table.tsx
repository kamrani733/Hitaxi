"use client";

import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { FAQColumns, handleFAQRowClick } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllFAQs from "@/core/services/hook/faq/useGetAllFAQs";
import { useRouter } from "next/navigation";
import { FAQ } from "@/core/types/faq";

interface FAQTableProps {
  searchTerm: string;
}

export default function FAQTable({ searchTerm }: FAQTableProps) {
  const { faqs, totalFAQs, isLoading, isError, error } = useGetAllFAQs();
  const router = useRouter();

  // Filter FAQs based on search term
  const filteredFAQs = useMemo(() => {
    if (!searchTerm || !faqs) return faqs;
    
    const term = searchTerm.toLowerCase();
    return faqs.filter((faq: FAQ) => 
      faq.question.toLowerCase().includes(term) || 
      faq.answer.toLowerCase().includes(term) ||
      faq.keyword.toLowerCase().includes(term)
    );
  }, [faqs, searchTerm]);

  const displayCount = filteredFAQs?.length || 0;
  const totalCount = faqs?.length || 0;

  useEffect(() => {
    if (faqs) {
      console.log("FAQs data:", faqs);
    }
  }, [faqs]);

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading FAQs: {error?.message || "Unknown error"}
      </div>
    );
  }

  const handleRowClick = (row: any) => {
    // Check if the click target is part of the dropdown menu
    const isDropdownClick = (event: any) => {
      const target = event.target as HTMLElement;
      return target.closest('[role="menuitem"]') || target.closest('button');
    };

    return (event: React.MouseEvent) => {
      if (!isDropdownClick(event)) {
        handleFAQRowClick(row.original, router);
      }
    };
  };

  return (
    <div>
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : Array.isArray(filteredFAQs) && filteredFAQs.length > 0 ? (
        <>
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {displayCount} of {totalCount} FAQs matching "{searchTerm}"
            </div>
          )}
          <DataTable 
            columns={FAQColumns} 
            data={filteredFAQs} 
            onRowClick={handleRowClick}
          />
        </>
      ) : (
        <div className="text-center mt-20">
          {searchTerm ? (
            <div>
              <h1 className="text-xl font-medium">No matching FAQs found</h1>
              <p className="text-muted-foreground mt-2">
                No FAQs match your search for "{searchTerm}"
              </p>
            </div>
          ) : (
            <h1 className="text-xl font-medium">No FAQs Found</h1>
          )}
        </div>
      )}
    </div>
  );
}
