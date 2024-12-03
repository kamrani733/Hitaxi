export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return <div className="px-5">{children}</div>;
}
