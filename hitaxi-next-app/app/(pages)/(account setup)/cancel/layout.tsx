export default function CancelLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>): JSX.Element {
    return (
      <div className="relative p-6 w-full flex flex-col flex-grow items-start justify-start">
        <div className="flex-grow w-full">{children}</div>
      </div>
    );
  }
  