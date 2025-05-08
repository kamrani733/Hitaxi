const baseClassName = "rounded-lg w-full px-3 py-1 text-center";

export const StatusObj: { [key: number]: React.ReactNode } = {
  0: <h1 className={baseClassName + " bg-gray-500 text-white"}>Pending</h1>,
  1: <h1 className={baseClassName + " bg-gray-500 text-white"}>Searching</h1>,
  2: <h1 className={baseClassName + " bg-yellow-500 text-white"}>Not Found</h1>,
  3: (
    <h1 className={baseClassName + " bg-green-700 text-white"}>In Progress</h1>
  ),
  4: <h1 className={baseClassName + " bg-green-600 text-white"}>Started</h1>,
  5: <h1 className={baseClassName + " bg-blue-500 text-white"}>Completed</h1>,
  6: <h1 className={baseClassName + " bg-red-800 text-white"}>Canceled</h1>,
};
