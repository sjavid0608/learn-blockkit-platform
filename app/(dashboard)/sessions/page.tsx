'use client';

import { useEffect, useState } from 'react';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface Session {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await fetch('/api/sessions');
        const data = await response.json();
        setSessions(data);
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '30px',
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    overflow: 'hidden',
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
  };

  const thStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.background,
    padding: SF_SPACING.lg,
    textAlign: 'left',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    fontWeight: '600',
    color: SF_COLORS.textSecondary,
    borderBottom: `1px solid ${SF_COLORS.border}`,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const tdStyle: React.CSSProperties = {
    padding: SF_SPACING.lg,
    borderBottom: `1px solid ${SF_COLORS.border}`,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    color: SF_COLORS.textPrimary,
  };

  const badgeStyle: (status: string) => React.CSSProperties = (status) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    fontWeight: '600',
    backgroundColor: status === 'active' ? '#E6F7EE' : '#FFF3E0',
    color: status === 'active' ? SF_COLORS.success : SF_COLORS.warning,
  });

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: SF_COLORS.textSecondary,
  };

  if (loading) {
    return <div style={loadingStyle}>Loading sessions...</div>;
  }

  return (
    <div>
      <h1 style={titleStyle}>Sessions</h1>

      {sessions.length === 0 ? (
        <div style={loadingStyle}>No sessions found</div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Start Date</th>
              <th style={thStyle}>End Date</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td style={tdStyle}>{session.title}</td>
                <td style={tdStyle}>{session.description || '-'}</td>
                <td style={tdStyle}>{new Date(session.startDate).toLocaleDateString()}</td>
                <td style={tdStyle}>{new Date(session.endDate).toLocaleDateString()}</td>
                <td style={tdStyle}>
                  <span style={badgeStyle(session.status)}>{session.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
