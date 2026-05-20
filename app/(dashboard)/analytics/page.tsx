'use client';

import { useEffect, useState } from 'react';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface Analytics {
  totalSessions: number;
  activeSessions: number;
  totalUsers: number;
  totalChannels: number;
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch('/api/analytics/overview');
        const data = await response.json();
        setAnalytics(data);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '30px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: SF_SPACING.xl,
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
  };

  const metricTitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    fontWeight: '600',
    color: SF_COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: SF_SPACING.md,
  };

  const metricValueStyle: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
  };

  const subtextStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.textSecondary,
    marginTop: SF_SPACING.sm,
  };

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: SF_COLORS.textSecondary,
  };

  if (loading) {
    return <div style={loadingStyle}>Loading analytics...</div>;
  }

  if (!analytics) {
    return <div style={loadingStyle}>Failed to load analytics</div>;
  }

  return (
    <div>
      <h1 style={titleStyle}>Analytics Overview</h1>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <div style={metricTitleStyle}>Total Sessions</div>
          <div style={metricValueStyle}>{analytics.totalSessions}</div>
          <div style={subtextStyle}>All time sessions</div>
        </div>

        <div style={cardStyle}>
          <div style={metricTitleStyle}>Active Sessions</div>
          <div style={{ ...metricValueStyle, color: SF_COLORS.success }}>{analytics.activeSessions}</div>
          <div style={subtextStyle}>Currently running</div>
        </div>

        <div style={cardStyle}>
          <div style={metricTitleStyle}>Total Users</div>
          <div style={{ ...metricValueStyle, color: SF_COLORS.primary }}>{analytics.totalUsers}</div>
          <div style={subtextStyle}>Registered users</div>
        </div>

        <div style={cardStyle}>
          <div style={metricTitleStyle}>Slack Channels</div>
          <div style={{ ...metricValueStyle, color: SF_COLORS.accent }}>{analytics.totalChannels}</div>
          <div style={subtextStyle}>Connected channels</div>
        </div>
      </div>
    </div>
  );
}
