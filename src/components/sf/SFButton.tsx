'use client';

import { SF_COLORS, SF_TYPOGRAPHY, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'danger';

interface SFButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: SF_COLORS.primary,
    color: 'white',
    border: 'none',
  },
  secondary: {
    backgroundColor: SF_COLORS.secondary,
    color: 'white',
    border: 'none',
  },
  neutral: {
    backgroundColor: SF_COLORS.cardBackground,
    color: SF_COLORS.textPrimary,
    border: `1px solid ${SF_COLORS.border}`,
  },
  danger: {
    backgroundColor: SF_COLORS.error,
    color: 'white',
    border: 'none',
  },
};

export default function SFButton({
  children,
  variant = 'primary',
  disabled = false,
  onClick,
  type = 'button',
  style,
}: SFButtonProps) {
  const baseStyle: React.CSSProperties = {
    padding: '12px 20px',
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    fontFamily: SF_TYPOGRAPHY.fontFamily,
    ...variantStyles[variant],
    ...style,
  };

  return (
    <button type={type} style={baseStyle} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
