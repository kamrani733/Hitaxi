'use client';

import React from 'react';
import { PaginationItemType, Pagination, PaginationItemRenderProps } from '@heroui/pagination';
import { cn } from '@heroui/theme';

interface Props {
  initialPage: number;
  total: number;
  onChange: (e: number) => void;
}

export default function CustomPagination({ initialPage, onChange, total }: Props) {
  const ChevronIcon = (props: any) => {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        focusable="false"
        height="1em"
        role="presentation"
        viewBox="0 0 24 24"
        width="1em"
        {...props}
      >
        <path
          d="M15.5 19l-7-7 7-7"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    );
  };

  const renderItem = ({
    ref,
    key,
    value,
    isActive,
    onNext,
    onPrevious,
    setPage,
    className,
  }: PaginationItemRenderProps) => {
    if (value === PaginationItemType.NEXT) {
      return null;
    }

    if (value === PaginationItemType.PREV) {
      return null;
    }

    if (value === PaginationItemType.DOTS) {
      return (
        <button key={key} className={className}>
          ...
        </button>
      );
    }

    return (
      <button
        key={key}
        ref={ref}
        className={cn(className, isActive && 'text-white bg-gradient-to-br from-primary to-yellow-800 font-bold')}
        onClick={() => setPage(value)}
      >
        {value}
      </button>
    );
  };

  return (
    <Pagination
      size="lg"
      className="w-fit"
      initialPage={initialPage}
      onChange={onChange}
      renderItem={renderItem}
      total={total}
      variant="light"
    />
  );
}
