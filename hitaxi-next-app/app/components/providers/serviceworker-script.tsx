'use client';

import { registerServiceWorker } from '@/app/core/utils/registerServiceWorker';
import { useEffect } from 'react';

export default function ServiceWorkerScript() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      registerServiceWorker();
    }
  }, []);

  return null;
}
