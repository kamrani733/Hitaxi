import HeaderNav from '@/app/components/navbars/header-nav';
import SideNav from '@/app/components/navbars/side-nav';
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="w-full max-w-screen-sm flex flex-col items-center">
      <HeaderNav title="Booking" />
      <div className=" flex-grow flex flex-col w-full">{children}</div>
      <SideNav />
    </div>
  );
}
