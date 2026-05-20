'use client';

import { SF_COLORS, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface SFCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export default function SFCard({ children, style }: SFCardProps) {
  const cardStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: SF_SPACING.lg,
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
    ...style,
  };

  return <div style={cardStyle}>{children}</div>;
}
