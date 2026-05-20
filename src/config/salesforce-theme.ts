export const SF_COLORS = {
  primary: '#00A1DF',
  secondary: '#00396B',
  accent: '#FF6600',
  textPrimary: '#16325C',
  textSecondary: '#54698D',
  success: '#00A550',
  warning: '#FF9900',
  error: '#C23030',
  background: '#F7F9FB',
  cardBackground: '#FFFFFF',
  border: '#E8E9E9',
} as const;

export const SF_TYPOGRAPHY = {
  fontFamily: '"Salesforce Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontSize: {
    small: '12px',
    body: '14px',
    subheading: '16px',
    heading: '18px',
    title: '24px',
  },
} as const;

export const SF_SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  xxl: '32px',
} as const;

export const SF_SHADOWS = {
  card: '0 2px 4px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04)',
  elevated: '0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
  dropdown: '0 8px 16px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)',
} as const;

export const SF_BORDER_RADIUS = {
  small: '4px',
  medium: '8px',
  large: '12px',
} as const;
