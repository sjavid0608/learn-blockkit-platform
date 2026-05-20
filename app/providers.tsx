'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { ReactNode } from 'react';
import { DarkModeProvider } from '@/components/ui/DarkModeProvider';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem storageKey="theme-preference">
      <DarkModeProvider />
      {children}
      <Toaster
        position="top-right"
        richColors
        closeButton
        expand={true}
      />
    </ThemeProvider>
  );
}
