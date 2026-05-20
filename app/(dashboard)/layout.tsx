'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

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
    backgroundColor: '#f9fafb',
  };

  const sidebarStyle: React.CSSProperties = {
    width: '280px',
    backgroundColor: '#1f2937',
    color: 'white',
    padding: '20px',
    borderRight: '1px solid #374151',
  };

  const sidebarTitleStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '30px',
    paddingBottom: '15px',
    borderBottom: '1px solid #374151',
  };

  const navLinkStyle: React.CSSProperties = {
    display: 'block',
    padding: '12px 16px',
    marginBottom: '8px',
    color: '#d1d5db',
    textDecoration: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.2s',
  };

  const logoutButtonStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    padding: '12px 16px',
    marginTop: '30px',
    backgroundColor: '#374151',
    color: '#f3f4f6',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  };

  const mainContentStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  };

  const headerStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderBottom: '1px solid #e5e7eb',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const contentStyle: React.CSSProperties = {
    flex: 1,
    padding: '40px',
  };

  return (
    <div style={layoutStyle}>
      <aside style={sidebarStyle}>
        <div style={sidebarTitleStyle}>Learn++ Platform</div>
        <nav>
          <a
            href="/dashboard"
            style={{ ...navLinkStyle, backgroundColor: '#374151' }}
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
          <h1 style={{ margin: 0, fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>
            Learning Management System
          </h1>
        </header>
        <main style={contentStyle}>{children}</main>
      </div>
    </div>
  );
}
