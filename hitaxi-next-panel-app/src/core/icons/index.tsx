import { cn } from "@/lib/utils";

export const NavigationItemSelector = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <svg
      className={cn("fill-NavItem w-[6px] h-[40px]", className)}
      viewBox="0 0 6 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 0C3.31371 0 6 2.68629 6 6V34C6 37.3137 3.31371 40 0 40V0Z" />
    </svg>
  );
};
