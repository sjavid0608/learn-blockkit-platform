'use client';

import { useEffect, useState } from 'react';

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
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '10px',
  };

  const headerContainerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  };

  const syncButtonStyle: React.CSSProperties = {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  const syncInfoStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '4px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '20px',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    borderLeft: '4px solid #0070f3',
  };

  const channelNameStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '8px',
  };

  const channelIdStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#9ca3af',
    marginBottom: '12px',
    fontFamily: 'monospace',
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '12px',
  };

  const statusBadgeStyle: (active: boolean) => React.CSSProperties = (active) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: active ? '#d1fae5' : '#fee2e2',
    color: active ? '#065f46' : '#991b1b',
  });

  const connectedBadgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    marginLeft: '8px',
  };

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: '#6b7280',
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
