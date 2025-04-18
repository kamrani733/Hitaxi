import { Spinner } from '@heroui/react';

export default function LoadingPage() {
  return (
    <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex gap-5 items-center justify-center">
      Loading <Spinner />
    </div>
  );
}
