export default function AddressLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return <div className="pb-10">{children}</div>;
}
