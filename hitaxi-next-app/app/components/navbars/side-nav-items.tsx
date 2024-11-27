'use client';

import React from 'react';

type Props = {
  children: React.ReactNode;
};

export default function SideNavItems({ children }: Props) {
  return (
    <ul className="dark:text-light1 dark:bg-dark1 z-10000 light:bg-light1  light:text-dark1 flex-grow  bottom-5 text-center flex justify-between px-8 items-center gap-x-4">
      {children}
    </ul>
  );
}
