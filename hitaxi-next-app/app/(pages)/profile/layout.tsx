import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/SideNav';

export default function WalletLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="px-5 pb-10">
      <Navbar title="Profile" hasChildNode={false} moreOptionEnable />
      {children}
      <div className="flex justify-center">
        <SideNav showLocationInput={false} showToggle={false} />
      </div>
    </div>
  );
}
