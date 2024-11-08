export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <div className=" max-w-screen-sm flex-grow flex flex-col w-full">
      {' '}
      <div className="flex-grow w-full">{children}</div>
    </div>
  );
}
