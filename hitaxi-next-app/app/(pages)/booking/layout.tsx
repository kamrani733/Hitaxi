import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="w-full pb-[100px]">
      <div className="p-5">
        <Navbar title="My Booking" hasChildNode={false} />
        <div>{children}</div>
      </div>
        <SideNav />
    </div>
  );
}
