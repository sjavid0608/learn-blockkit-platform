'use client';

import { useEffect, useState } from 'react';

interface SlackStatus {
  success: boolean;
  connected: boolean;
  workspace?: {
    name: string;
    url: string;
    icon?: string;
  };
  user?: string;
  channels?: Array<{
    id: string;
    name: string;
    isPrivate: boolean;
  }>;
  error?: string;
}

export function SlackConnectionStatus() {
  const [status, setStatus] = useState<SlackStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch('/api/slack/mcp-verify');
        const data = await response.json();
        setStatus(data);
      } catch (error) {
        setStatus({
          success: false,
          connected: false,
          error: error instanceof Error ? error.message : 'Failed to check connection',
        });
      } finally {
        setLoading(false);
      }
    };

    checkConnection();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          padding: '16px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          textAlign: 'center',
        }}
      >
        ⏳ Checking Slack connection...
      </div>
    );
  }

  if (!status?.connected) {
    return (
      <div
        style={{
          padding: '16px',
          backgroundColor: '#fee',
          borderLeft: '4px solid #c00',
          borderRadius: '4px',
        }}
      >
        <div style={{ fontWeight: '600', color: '#c00', marginBottom: '8px' }}>
          ❌ Slack Not Connected
        </div>
        <div style={{ fontSize: '14px', color: '#666' }}>
          {status?.error || 'Unable to connect to Slack via MCP'}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '16px',
        backgroundColor: '#efe',
        borderLeft: '4px solid #0a0',
        borderRadius: '4px',
      }}
    >
      <div style={{ fontWeight: '600', color: '#0a0', marginBottom: '8px' }}>
        ✅ Slack Connected
      </div>
      <div style={{ fontSize: '14px', color: '#333', marginBottom: '8px' }}>
        <strong>Workspace:</strong> {status.workspace?.name || 'Unknown'}
      </div>
      <div style={{ fontSize: '14px', color: '#333', marginBottom: '8px' }}>
        <strong>User:</strong> {status.user || 'Unknown'}
      </div>
      <div style={{ fontSize: '14px', color: '#333' }}>
        <strong>Channels:</strong> {status.channels?.length || 0} available
      </div>
      {status.channels && status.channels.length > 0 && (
        <div
          style={{
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid #ccc',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>
            Channels:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {status.channels.map(ch => (
              <span
                key={ch.id}
                style={{
                  fontSize: '12px',
                  backgroundColor: ch.isPrivate ? '#ddd' : '#0a0',
                  color: ch.isPrivate ? '#333' : '#fff',
                  padding: '4px 8px',
                  borderRadius: '4px',
                }}
              >
                {ch.isPrivate ? '🔒' : '💬'} {ch.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
