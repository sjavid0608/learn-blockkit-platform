'use client';

import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS } from '@/config/salesforce-theme';

interface SFHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SFHeader({ title, subtitle }: SFHeaderProps) {
  const headerStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.secondary,
    color: 'white',
    padding: `${SF_SPACING.lg} ${SF_SPACING.xl}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: SF_SHADOWS.card,
  };

  const titleStyle: React.CSSProperties = {
    margin: 0,
    fontSize: SF_TYPOGRAPHY.fontSize.heading,
    fontWeight: '600',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    opacity: 0.8,
    marginTop: '2px',
  };

  return (
    <header style={headerStyle}>
      <div>
        <h1 style={titleStyle}>{title}</h1>
        {subtitle && <div style={subtitleStyle}>{subtitle}</div>}
      </div>
      <img src="/salesforce-logo.svg" alt="Salesforce" style={{ height: '28px' }} />
    </header>
  );
}
