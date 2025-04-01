'use client';

import { Provider } from 'react-redux';
import { store } from '@/app/core/store/store';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
} 