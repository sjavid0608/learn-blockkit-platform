'use client';

import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING } from '@/config/salesforce-theme';

interface Tab {
  id: string;
  label: string;
}

interface SFTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function SFTabs({ tabs, activeTab, onTabChange }: SFTabsProps) {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    borderBottom: `1px solid ${SF_COLORS.border}`,
    marginBottom: SF_SPACING.xl,
  };

  const tabStyle = (isActive: boolean): React.CSSProperties => ({
    padding: `${SF_SPACING.md} ${SF_SPACING.lg}`,
    cursor: 'pointer',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: isActive ? '600' : '400',
    color: isActive ? SF_COLORS.primary : SF_COLORS.textSecondary,
    borderBottom: isActive ? `3px solid ${SF_COLORS.primary}` : '3px solid transparent',
    transition: 'color 0.2s, border-color 0.2s',
    fontFamily: SF_TYPOGRAPHY.fontFamily,
  });

  return (
    <div style={containerStyle}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          style={tabStyle(tab.id === activeTab)}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
