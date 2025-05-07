"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CircleX } from "lucide-react";
import { DateRange } from "react-day-picker";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DateRangePickerProps {
  className?: string;
  startDateSearchParam?: string;
  endDateSearchParam?: string;
  pageSearchParam?: string;
}

export function DateRangePicker({
  className,
  startDateSearchParam = "startDate",
  endDateSearchParam = "endDate",
  pageSearchParam = "page",
}: DateRangePickerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialStartDate = searchParams.get(startDateSearchParam);
  const initialEndDate = searchParams.get(endDateSearchParam);
  const [date, setDate] = React.useState<DateRange | undefined>(() => {
    if (initialStartDate) {
      return {
        from: new Date(initialStartDate),
        to: initialEndDate ? new Date(initialEndDate) : undefined,
      };
    }
    return undefined;
  });

  const updateUrl = (newDate: DateRange | undefined) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (newDate?.from) {
      newSearchParams.set(
        startDateSearchParam,
        format(newDate.from, "yyyy-MM-dd")
      );
      if (newDate.to) {
        newSearchParams.set(
          endDateSearchParam,
          format(newDate.to, "yyyy-MM-dd")
        );
      } else {
        newSearchParams.delete(endDateSearchParam);
      }
      newSearchParams.set(pageSearchParam, "1");
    } else {
      newSearchParams.delete(startDateSearchParam);
      newSearchParams.delete(endDateSearchParam);
      newSearchParams.set(pageSearchParam, "1");
    }
    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
  };

  const handleSelect = (newDate: DateRange | undefined) => {
    setDate(newDate);
    updateUrl(newDate);
  };

  const handleReset = () => {
    setDate(undefined);
    updateUrl(undefined);
  };

  return (
    <div className={cn("flex gap-2 h-fit items-center", className)}>
      <Popover>
        <PopoverTrigger className="bg-transparent" asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-fit justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div className="flex flex-col">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={handleSelect}
              numberOfMonths={2}
            />
          </div>
        </PopoverContent>
      </Popover>

      {date && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <CircleX
                onClick={handleReset}
                className="size-4 cursor-pointer hover:scale-105 transition-all text-red-600"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear Calendar</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
}
