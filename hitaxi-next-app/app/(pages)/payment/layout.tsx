export default function PeymentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return <div className="px-5">{children}</div>;
}
