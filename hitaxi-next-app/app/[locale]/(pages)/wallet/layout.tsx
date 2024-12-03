
export default function WalletLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className="w-full h-screen flex flex-col items-center">
      {children}
    </div>
  );
}
