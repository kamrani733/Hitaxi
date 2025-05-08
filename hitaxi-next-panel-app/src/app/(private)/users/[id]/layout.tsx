import UserLayout from "@/components/partials/layouts/user-layout";

export default function layout({ children }: { children: React.ReactNode }) {
  return <UserLayout>{children}</UserLayout>;
}
