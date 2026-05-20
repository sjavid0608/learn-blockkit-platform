'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SearchBar } from '@/components/ui/SearchBar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/');
    }

    // Load theme preference
    const savedTheme = localStorage.getItem('theme-mode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setIsDark(shouldBeDark);
    applyTheme(shouldBeDark);
  }, [router]);

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement;
    const body = document.body;

    if (dark) {
      html.style.backgroundColor = '#1A1A1A';
      body.style.backgroundColor = '#1A1A1A';
      body.style.color = '#E0E0E0';
      localStorage.setItem('theme-mode', 'dark');
    } else {
      html.style.backgroundColor = '#F7F9FB';
      body.style.backgroundColor = '#F7F9FB';
      body.style.color = '#16325C';
      localStorage.setItem('theme-mode', 'light');
    }
  };

  const handleToggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    applyTheme(newIsDark);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    router.push('/');
  };

  // Light mode colors
  const lightColors = {
    sidebarBg: '#00396B',
    sidebarText: 'white',
    headerBg: '#FFFFFF',
    headerBorder: '#E8E9E9',
    contentBg: '#F7F9FB',
    textPrimary: '#16325C',
    textSecondary: '#54698D',
  };

  // Dark mode colors
  const darkColors = {
    sidebarBg: '#001B2F',
    sidebarText: 'white',
    headerBg: '#242424',
    headerBorder: '#404040',
    contentBg: '#1A1A1A',
    textPrimary: '#E0E0E0',
    textSecondary: '#999999',
  };

  const colors = isDark ? darkColors : lightColors;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: colors.contentBg }}>
      <aside
        style={{
          width: '280px',
          backgroundColor: colors.sidebarBg,
          color: colors.sidebarText,
          padding: '24px',
          borderRight: `1px solid ${colors.sidebarBg}`,
          display: 'flex',
          flexDirection: 'column',
          transition: 'background-color 0.3s, color 0.3s',
        }}
      >
        <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '30px', paddingBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
          📚 Learn++
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <a href="/dashboard" style={{ padding: '12px 16px', marginBottom: '8px', color: colors.sidebarText, textDecoration: 'none', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.15)', fontWeight: '500' }}>
            Dashboard
          </a>
          <a href="/sessions" style={{ padding: '12px 16px', marginBottom: '8px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Sessions
          </a>
          <a href="/channels" style={{ padding: '12px 16px', marginBottom: '8px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Channels
          </a>
          <a href="/blockkit-builder" style={{ padding: '12px 16px', marginBottom: '8px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            BlockKit Builder
          </a>
          <a href="/analytics" style={{ padding: '12px 16px', marginBottom: '8px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Analytics
          </a>
          <a href="/settings" style={{ padding: '12px 16px', marginBottom: '8px', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Settings
          </a>
          <button style={{ width: '100%', padding: '12px 16px', marginTop: '30px', backgroundColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }} onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header
          style={{
            backgroundColor: colors.headerBg,
            borderBottom: `1px solid ${colors.headerBorder}`,
            padding: '16px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.07)',
            transition: 'background-color 0.3s, border-color 0.3s',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '18px', fontWeight: '600', color: colors.textPrimary }}>
              Learning Management System
            </h1>
            <SearchBar />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={handleToggleTheme}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '20px',
                padding: '8px',
                borderRadius: '4px',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <div style={{ fontSize: '12px', color: colors.textSecondary }}>Powered by Salesforce</div>
          </div>
        </header>
        <main
          style={{
            flex: 1,
            padding: '24px',
            backgroundColor: colors.contentBg,
            color: colors.textPrimary,
            transition: 'background-color 0.3s, color 0.3s',
            overflowY: 'auto',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
