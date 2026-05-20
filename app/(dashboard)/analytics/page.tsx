'use client';

import { useEffect, useState } from 'react';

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
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '30px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  };

  const metricTitleStyle: React.CSSProperties = {
    fontSize: '13px',
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '12px',
  };

  const metricValueStyle: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1f2937',
  };

  const subtextStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#9ca3af',
    marginTop: '8px',
  };

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: '#6b7280',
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
          <div style={metricValueStyle}>{analytics.activeSessions}</div>
          <div style={subtextStyle}>Currently running</div>
        </div>

        <div style={cardStyle}>
          <div style={metricTitleStyle}>Total Users</div>
          <div style={metricValueStyle}>{analytics.totalUsers}</div>
          <div style={subtextStyle}>Registered users</div>
        </div>

        <div style={cardStyle}>
          <div style={metricTitleStyle}>Slack Channels</div>
          <div style={metricValueStyle}>{analytics.totalChannels}</div>
          <div style={subtextStyle}>Connected channels</div>
        </div>
      </div>
    </div>
  );
}
