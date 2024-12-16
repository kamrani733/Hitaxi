'use client';

<<<<<<< HEAD
import Navbar from '@/app/components/layout/navbar';
=======
import ProtectedRoute from '@/app/components/ProtectedRoute';
>>>>>>> 06b8a81997bf77c92566c8f6f5f6d4285a9021bf

export default function ProfileSetupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
<<<<<<< HEAD
    <div className="relative p-6 w-full flex flex-col flex-grow items-start justify-start">
      <Navbar title={'Fill Your Profile'} hasChildNode={false} />
      <div className="flex-grow w-full">{children}</div>
    </div>
=======
   // <ProtectedRoute>
      <div className="relative p-6 w-full flex flex-col flex-grow items-start justify-start">
          {children}
      </div>
    //</ProtectedRoute>
>>>>>>> 06b8a81997bf77c92566c8f6f5f6d4285a9021bf
  );
}
