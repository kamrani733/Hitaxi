'use client';

import ProtectedRoute from '@/app/components/ProtectedRoute';

export default function ProfileSetupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
   // <ProtectedRoute>
      <div className="relative p-6 w-full flex flex-col flex-grow items-start justify-start">
          {children}
      </div>
    //</ProtectedRoute>
  );
}
