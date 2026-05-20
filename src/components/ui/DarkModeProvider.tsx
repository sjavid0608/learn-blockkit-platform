'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export function DarkModeProvider() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const isDark = resolvedTheme === 'dark';
    const html = document.documentElement;

    if (isDark) {
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
    } else {
      html.classList.remove('dark');
      html.style.colorScheme = 'light';
    }

    // Apply CSS variable overrides
    if (isDark) {
      html.style.setProperty('--sf-primary', '#00A1DF');
      html.style.setProperty('--sf-secondary', '#001B2F');
      html.style.setProperty('--sf-background', '#1A1A1A');
      html.style.setProperty('--sf-card-background', '#242424');
      html.style.setProperty('--sf-border', '#404040');
      html.style.setProperty('--sf-text-primary', '#E0E0E0');
      html.style.setProperty('--sf-text-secondary', '#999999');
    } else {
      html.style.setProperty('--sf-primary', '#00A1DF');
      html.style.setProperty('--sf-secondary', '#00396B');
      html.style.setProperty('--sf-background', '#F7F9FB');
      html.style.setProperty('--sf-card-background', '#FFFFFF');
      html.style.setProperty('--sf-border', '#E8E9E9');
      html.style.setProperty('--sf-text-primary', '#16325C');
      html.style.setProperty('--sf-text-secondary', '#54698D');
    }
  }, [resolvedTheme, mounted]);

  return null;
}
