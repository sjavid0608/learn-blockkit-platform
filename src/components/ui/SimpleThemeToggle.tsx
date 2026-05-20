'use client';

import { useEffect, useState } from 'react';

export function SimpleThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check localStorage on mount
    const savedTheme = localStorage.getItem('simple-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    setIsDark(shouldBeDark);
    applyTheme(shouldBeDark);
  }, []);

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement;

    if (dark) {
      html.style.backgroundColor = '#1A1A1A';
      html.style.color = '#E0E0E0';
      document.body.style.backgroundColor = '#1A1A1A';
      document.body.style.color = '#E0E0E0';

      // Apply dark theme CSS variables
      html.style.setProperty('--sf-primary', '#00A1DF');
      html.style.setProperty('--sf-secondary', '#001B2F');
      html.style.setProperty('--sf-accent', '#FF9800');
      html.style.setProperty('--sf-text-primary', '#E0E0E0');
      html.style.setProperty('--sf-text-secondary', '#999999');
      html.style.setProperty('--sf-success', '#00B050');
      html.style.setProperty('--sf-warning', '#FFB900');
      html.style.setProperty('--sf-error', '#FF6B6B');
      html.style.setProperty('--sf-background', '#1A1A1A');
      html.style.setProperty('--sf-card-background', '#242424');
      html.style.setProperty('--sf-border', '#404040');

      localStorage.setItem('simple-theme', 'dark');
    } else {
      html.style.backgroundColor = '#F7F9FB';
      html.style.color = '#16325C';
      document.body.style.backgroundColor = '#F7F9FB';
      document.body.style.color = '#16325C';

      // Apply light theme CSS variables
      html.style.setProperty('--sf-primary', '#00A1DF');
      html.style.setProperty('--sf-secondary', '#00396B');
      html.style.setProperty('--sf-accent', '#FF6600');
      html.style.setProperty('--sf-text-primary', '#16325C');
      html.style.setProperty('--sf-text-secondary', '#54698D');
      html.style.setProperty('--sf-success', '#00A550');
      html.style.setProperty('--sf-warning', '#FF9900');
      html.style.setProperty('--sf-error', '#C23030');
      html.style.setProperty('--sf-background', '#F7F9FB');
      html.style.setProperty('--sf-card-background', '#FFFFFF');
      html.style.setProperty('--sf-border', '#E8E9E9');

      localStorage.setItem('simple-theme', 'light');
    }
  };

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    applyTheme(newIsDark);
  };

  if (!mounted) {
    return (
      <button
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: '18px',
          padding: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '4px',
        }}
        disabled
      >
        ⏳
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
      }}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
        transition: 'background-color 0.2s',
      }}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-label="Toggle theme"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
