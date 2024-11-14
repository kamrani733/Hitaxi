import Navbar from '@/app/components/layout/navbar';

export default function HelpCenterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="px-5">
      <Navbar
        title="Help Center"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />

      {children}
    </div>
  );
}
