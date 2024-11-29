'use client';

import { useEffect } from 'react';

export default function ThemeScript() {
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme) {
      if (theme === 'dark') {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    } else {
      localStorage.setItem('theme', 'dark');
      document.body.classList.add('dark');
    }
  }, []);

  return null;
}
