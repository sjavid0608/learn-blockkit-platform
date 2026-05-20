'use client';

import { SF_COLORS, SF_TYPOGRAPHY } from '@/config/salesforce-theme';

type BadgeVariant = 'success' | 'warning' | 'error' | 'neutral' | 'info';
type BadgeSize = 'small' | 'medium' | 'large';

interface SFBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const variantColors: Record<BadgeVariant, { bg: string; color: string }> = {
  success: { bg: '#E6F7EE', color: SF_COLORS.success },
  warning: { bg: '#FFF3E0', color: SF_COLORS.warning },
  error: { bg: '#FDEDED', color: SF_COLORS.error },
  neutral: { bg: SF_COLORS.background, color: SF_COLORS.textSecondary },
  info: { bg: '#E1F5FE', color: SF_COLORS.primary },
};

const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
  small: { padding: '2px 8px', fontSize: '11px' },
  medium: { padding: '4px 12px', fontSize: SF_TYPOGRAPHY.fontSize.small },
  large: { padding: '6px 16px', fontSize: SF_TYPOGRAPHY.fontSize.body },
};

export default function SFBadge({ children, variant = 'neutral', size = 'medium' }: SFBadgeProps) {
  const colors = variantColors[variant];

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    borderRadius: '12px',
    fontWeight: '600',
    backgroundColor: colors.bg,
    color: colors.color,
    ...sizeStyles[size],
  };

  return <span style={badgeStyle}>{children}</span>;
}
