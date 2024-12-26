import React, { Suspense } from 'react';

export default function layout({ children }: { children: React.ReactElement }) {
  return <Suspense>{children}</Suspense>;
}
