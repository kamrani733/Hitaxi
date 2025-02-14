import Router from 'next/router';

export function useClientSideRouter() {
  const router = typeof window !== 'undefined' ? Router : null;

  return router;
}
