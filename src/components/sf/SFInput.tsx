'use client';

import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface SFInputProps {
  label?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  style?: React.CSSProperties;
}

export default function SFInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  style,
}: SFInputProps) {
  const containerStyle: React.CSSProperties = {
    marginBottom: SF_SPACING.lg,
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
    border: `1px solid ${error ? SF_COLORS.error : SF_COLORS.border}`,
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    boxSizing: 'border-box',
    color: SF_COLORS.textPrimary,
    backgroundColor: disabled ? SF_COLORS.background : SF_COLORS.cardBackground,
    fontFamily: SF_TYPOGRAPHY.fontFamily,
    ...style,
  };

  const errorStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.error,
    marginTop: SF_SPACING.xs,
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        style={inputStyle}
      />
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
}
