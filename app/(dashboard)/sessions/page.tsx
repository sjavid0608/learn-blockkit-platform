'use client';

import { useEffect, useState } from 'react';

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
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '30px',
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  };

  const thStyle: React.CSSProperties = {
    backgroundColor: '#f3f4f6',
    padding: '16px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: '600',
    color: '#6b7280',
    borderBottom: '1px solid #e5e7eb',
  };

  const tdStyle: React.CSSProperties = {
    padding: '16px',
    borderBottom: '1px solid #e5e7eb',
    fontSize: '14px',
    color: '#1f2937',
  };

  const badgeStyle: (status: string) => React.CSSProperties = (status) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: status === 'active' ? '#d1fae5' : '#fef3c7',
    color: status === 'active' ? '#065f46' : '#92400e',
  });

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: '#6b7280',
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
