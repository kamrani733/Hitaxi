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
import { getUsers } from "@/core/services/api/user/users";

interface SimplePaginationProps {
  totalItems: number;
  perPage: number;
  pageSearchParam?: string;
  perPageSearchParam?: string;
}

export default function SimplePagination({
  totalItems,
  perPage,
  pageSearchParam = "page",
  perPageSearchParam = "perPage",
}: SimplePaginationProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get(pageSearchParam)) || 1;
  const totalPages = Math.ceil(totalItems / perPage);
  const roleFilter = searchParams.get("roleFilter") || "User";
  const searchTerm = searchParams.get("searchTerm") || "";

  useEffect(() => {
    const prefetchPage = async (page: number) => {
      if (page >= 1 && page <= totalPages) {
        await queryClient.prefetchQuery({
          queryKey: ["users", page, perPage, roleFilter, searchTerm],
          queryFn: () =>
            getUsers({
              page: Number(page),
              perPage: Number(perPage),
              roleFilter,
              searchTerm,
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
  }, [currentPage, perPage, totalPages, queryClient, roleFilter, searchTerm]);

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
