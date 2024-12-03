import Navbar from '@/app/components/layout/navbar';

export default function AddressLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return <div className="px-5 pb-10">{children}</div>;
}
