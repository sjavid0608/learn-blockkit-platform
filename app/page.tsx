'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (email === 'admin@example.com' && password === 'admin123') {
        localStorage.setItem('authToken', 'demo-token-' + Date.now());
        localStorage.setItem('user', JSON.stringify({ email, name: 'Admin User' }));
        router.push('/dashboard');
      } else {
        setError('Invalid credentials. Use admin@example.com / admin123');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: SF_COLORS.secondary,
    backgroundImage: `linear-gradient(135deg, ${SF_COLORS.secondary} 0%, #004D8C 50%, ${SF_COLORS.primary} 100%)`,
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    padding: '40px',
    borderRadius: SF_BORDER_RADIUS.large,
    boxShadow: SF_SHADOWS.dropdown,
    width: '100%',
    maxWidth: '400px',
  };

  const logoContainerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: SF_SPACING.xl,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    marginBottom: SF_SPACING.sm,
    textAlign: 'center',
    color: SF_COLORS.textPrimary,
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    color: SF_COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SF_SPACING.xl,
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '20px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: SF_SPACING.sm,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '500',
    color: SF_COLORS.textPrimary,
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    border: `1px solid ${SF_COLORS.border}`,
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    boxSizing: 'border-box',
    color: SF_COLORS.textPrimary,
  };

  const buttonStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 20px',
    backgroundColor: SF_COLORS.primary,
    color: 'white',
    border: 'none',
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '600',
    cursor: isLoading ? 'not-allowed' : 'pointer',
    opacity: isLoading ? 0.6 : 1,
  };

  const errorStyle: React.CSSProperties = {
    color: SF_COLORS.error,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    marginBottom: '20px',
    textAlign: 'center',
  };

  const demoBadgeStyle: React.CSSProperties = {
    backgroundColor: '#E1F5FE',
    border: `1px solid ${SF_COLORS.primary}`,
    borderRadius: SF_BORDER_RADIUS.small,
    padding: SF_SPACING.md,
    marginBottom: '20px',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.secondary,
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={logoContainerStyle}>
          <img src="/salesforce-logo.svg" alt="Learn++ Platform" style={{ height: '40px', marginBottom: SF_SPACING.lg }} />
        </div>
        <h1 style={titleStyle}>Learn++ Block Kit Platform</h1>
        <p style={subtitleStyle}>Salesforce Learning Automation</p>

        <div style={demoBadgeStyle}>
          Demo credentials pre-filled. Click Sign In to continue.
        </div>

        {error && <div style={errorStyle}>{error}</div>}

        <form onSubmit={handleLogin}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              style={inputStyle}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
