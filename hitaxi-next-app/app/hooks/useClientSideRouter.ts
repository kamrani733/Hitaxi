import { useEffect } from 'react';
import Router from 'next/router';

export function useClientSideRouter() {
  const router = typeof window !== 'undefined' ? Router : null; // Check if it's client-side

  return router;
}
