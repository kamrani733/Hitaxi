import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const LoadingSkeleton = () => {
  return (
    <div className="max-w-5xl mt-7 mb-7 flex mx-auto shadow-xl rounded-2xl w-[1000px] justify-center gap-14 p-7">
      <div className="flex flex-col gap-5">
        <Skeleton className="h-[160px] w-[160px] rounded-full bg-gray-200 mt-10" />
        <Skeleton className="h-[20px] w-[160px] rounded-full bg-gray-200" />
        <Skeleton className="h-[20px] w-[160px] rounded-full bg-gray-200" />
      </div>

      <div className="flex flex-col justify-between">
        <Skeleton className="h-[200px] w-[600px] mt-7 rounded-md bg-gray-200" />
        <Skeleton className="h-[200px] w-[600px] rounded-md bg-gray-200" />
        <Skeleton className="h-[200px] w-[600px] rounded-md bg-gray-200" />
      </div>
    </div>
  );
};

export default LoadingSkeleton;
