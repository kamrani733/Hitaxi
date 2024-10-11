import HeaderNav from '@/app/components/navbars/HeaderNav';
import SideNav from '@/app/components/navbars/SideNav';
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="w-full max-w-screen-sm flex flex-col items-center">
      <HeaderNav />
      <div className=" flex-grow flex flex-col w-full">{children}</div>
      <SideNav showLocationInput={false} showToggle={false} />
    </div>
  );
}
