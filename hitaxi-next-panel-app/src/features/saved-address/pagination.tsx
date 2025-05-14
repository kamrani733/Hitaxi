"use client";

import { JSX, useCallback, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useQueryClient } from "@tanstack/react-query";
import { getSavedAddresses } from "@/core/services/api/saved-address/savedAddresses";

interface SavedAddressPaginationProps {
  totalItems: number;
  perPage: number;
  pageSearchParam?: string;
  perPageSearchParam?: string;
}

export default function SavedAddressPagination({
  totalItems,
  perPage,
  pageSearchParam = "page",
  perPageSearchParam = "perPage",
}: SavedAddressPaginationProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get(pageSearchParam)) || 1;
  const totalPages = Math.ceil(totalItems / perPage);
  const userId = searchParams.get("userId");
  const searchTerm = searchParams.get("searchTerm");

  useEffect(() => {
    const prefetchPage = async (page: number) => {
      if (page >= 1 && page <= totalPages) {
        await queryClient.prefetchQuery({
          queryKey: ["savedAddresses", { userId, searchTerm, page, perPage }],
          queryFn: () =>
            getSavedAddresses({
              userId: userId || undefined,
              searchTerm: searchTerm || undefined,
              page: Number(page),
              perPage: Number(perPage),
            }),
        });
      }
    };

    if (currentPage > 1) {
      prefetchPage(currentPage - 1);
    }
    if (currentPage < totalPages) {
      prefetchPage(currentPage + 1);
    }
  }, [
    currentPage,
    perPage,
    totalPages,
    queryClient,
    userId,
    searchTerm,
  ]);

  const updateUrl = useCallback(
    (newPage: number) => {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set(pageSearchParam, String(newPage));
      newSearchParams.set(perPageSearchParam, String(perPage));
      router.replace(`${pathname}?${newSearchParams.toString()}`, {
        scroll: false,
      });
    },
    [
      searchParams,
      pathname,
      router,
      pageSearchParam,
      perPageSearchParam,
      perPage,
    ]
  );

  const renderPageNumbers = () => {
    const pages: JSX.Element[] = [];
    const maxVisiblePages = 3;
    let startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      pages.push(
        <PaginationItem key="start-1">
          <PaginationLink
            href="#"
            onClick={(e) => {
              e.preventDefault();
              updateUrl(1);
            }}
            isActive={false}
          >
            1
          </PaginationLink>
        </PaginationItem>
      );
      if (startPage > 2) {
        pages.push(<PaginationEllipsis key="start-ellipsis" />);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <PaginationItem key={i}>
          <PaginationLink
            href="#"
            onClick={(e) => {
              e.preventDefault();
              updateUrl(i);
            }}
            isActive={i === currentPage}
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(<PaginationEllipsis key="end-ellipsis" />);
      }
      pages.push(
        <PaginationItem key="end-last">
          <PaginationLink
            href="#"
            onClick={(e) => {
              e.preventDefault();
              updateUrl(totalPages);
            }}
            isActive={false}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return pages;
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage > 1) updateUrl(currentPage - 1);
            }}
            className={
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>
        {renderPageNumbers()}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage < totalPages) updateUrl(currentPage + 1);
            }}
            className={
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
} 