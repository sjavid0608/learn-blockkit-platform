'use client';

import { useEffect, useState } from 'react';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface Channel {
  id: string;
  name: string;
  channelId: string;
  description?: string;
  isActive: boolean;
}

export default function ChannelsPage() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState<string | null>(null);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const response = await fetch('/api/slack/channels');
        const data = await response.json();
        setChannels(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch channels:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, []);

  const handleSync = () => {
    setSyncing(true);
    console.log('Syncing channels from Slack...');
    setTimeout(() => {
      setSyncing(false);
      setLastSynced(new Date().toLocaleString());
    }, 1000);
  };

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '10px',
  };

  const headerContainerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  };

  const syncButtonStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.accent,
    color: 'white',
    border: 'none',
    borderRadius: SF_BORDER_RADIUS.small,
    padding: '10px 20px',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '600',
    cursor: 'pointer',
  };

  const syncInfoStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.textSecondary,
    marginTop: '4px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '20px',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: '20px',
    boxShadow: SF_SHADOWS.card,
    borderLeft: `4px solid ${SF_COLORS.primary}`,
    border: `1px solid ${SF_COLORS.border}`,
    borderLeftWidth: '4px',
    borderLeftColor: SF_COLORS.primary,
  };

  const channelNameStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.heading,
    fontWeight: '600',
    color: SF_COLORS.textPrimary,
    marginBottom: SF_SPACING.sm,
  };

  const channelIdStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.textSecondary,
    marginBottom: SF_SPACING.md,
    fontFamily: 'monospace',
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    color: SF_COLORS.textSecondary,
    marginBottom: SF_SPACING.md,
  };

  const statusBadgeStyle: (active: boolean) => React.CSSProperties = (active) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    fontWeight: '600',
    backgroundColor: active ? '#E6F7EE' : '#FDEDED',
    color: active ? SF_COLORS.success : SF_COLORS.error,
  });

  const connectedBadgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    fontWeight: '600',
    backgroundColor: '#E1F5FE',
    color: SF_COLORS.primary,
    marginLeft: SF_SPACING.sm,
  };

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: SF_COLORS.textSecondary,
  };

  if (loading) {
    return <div style={loadingStyle}>Loading channels...</div>;
  }

  return (
    <div>
      <div style={headerContainerStyle}>
        <div>
          <h1 style={titleStyle}>Slack Channels</h1>
          {lastSynced && (
            <div style={syncInfoStyle}>Last synced: {lastSynced}</div>
          )}
        </div>
        <button
          style={syncButtonStyle}
          onClick={handleSync}
          disabled={syncing}
        >
          {syncing ? 'Syncing...' : 'Sync from Slack'}
        </button>
      </div>

      {channels.length === 0 ? (
        <div style={loadingStyle}>No channels found</div>
      ) : (
        <div style={gridStyle}>
          {channels.map((channel) => (
            <div key={channel.id} style={cardStyle}>
              <div style={channelNameStyle}>#{channel.name}</div>
              <div style={channelIdStyle}>{channel.channelId}</div>
              {channel.description && <p style={descriptionStyle}>{channel.description}</p>}
              <div>
                <span style={statusBadgeStyle(channel.isActive)}>
                  {channel.isActive ? 'Active' : 'Inactive'}
                </span>
                <span style={connectedBadgeStyle}>Connected</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
