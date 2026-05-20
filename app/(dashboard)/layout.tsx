'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS } from '@/config/salesforce-theme';
import { SearchBar } from '@/components/ui/SearchBar';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    router.push('/');
  };

  const layoutStyle: React.CSSProperties = {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: SF_COLORS.background,
  };

  const sidebarStyle: React.CSSProperties = {
    width: '280px',
    backgroundColor: SF_COLORS.secondary,
    color: 'white',
    padding: SF_SPACING.xl,
    borderRight: `1px solid ${SF_COLORS.secondary}`,
  };

  const sidebarTitleStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '30px',
    paddingBottom: '15px',
    borderBottom: '1px solid rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    gap: SF_SPACING.md,
  };

  const navLinkStyle: React.CSSProperties = {
    display: 'block',
    padding: '12px 16px',
    marginBottom: SF_SPACING.sm,
    color: 'rgba(255,255,255,0.85)',
    textDecoration: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    transition: 'background-color 0.2s',
  };

  const activeLinkStyle: React.CSSProperties = {
    ...navLinkStyle,
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: 'white',
    fontWeight: '500',
  };

  const logoutButtonStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    padding: '12px 16px',
    marginTop: '30px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.9)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '500',
  };

  const mainContentStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  };

  const headerStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderBottom: `1px solid ${SF_COLORS.border}`,
    padding: '16px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: SF_SHADOWS.card,
  };

  const contentStyle: React.CSSProperties = {
    flex: 1,
    padding: SF_SPACING.xl,
  };

  return (
    <div style={layoutStyle}>
      <aside style={sidebarStyle}>
        <div style={sidebarTitleStyle}>
          <img src="/salesforce-logo.svg" alt="Learn++" style={{ height: '28px' }} />
        </div>
        <nav>
          <a
            href="/dashboard"
            style={activeLinkStyle}
          >
            Dashboard
          </a>
          <a href="/sessions" style={navLinkStyle}>
            Sessions
          </a>
          <a href="/channels" style={navLinkStyle}>
            Channels
          </a>
          <a href="/blockkit-builder" style={navLinkStyle}>
            BlockKit Builder
          </a>
          <a href="/analytics" style={navLinkStyle}>
            Analytics
          </a>
          <a href="/settings" style={navLinkStyle}>
            Settings
          </a>
          <button style={logoutButtonStyle} onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>

      <div style={mainContentStyle}>
        <header style={headerStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: SF_TYPOGRAPHY.fontSize.heading, fontWeight: '600', color: SF_COLORS.textPrimary }}>
              Learning Management System
            </h1>
            <SearchBar />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <ThemeToggle />
            <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary }}>
              Powered by Salesforce
            </div>
          </div>
        </header>
        <main style={contentStyle}>{children}</main>
      </div>
    </div>
  );
}
