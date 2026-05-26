'use client';

import { useState, useEffect } from 'react';
import { SlackConnectionStatus } from '@/components/slack/SlackConnectionStatus';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface SyncStatus {
  status: string;
  startedAt: string | null;
  completedAt: string | null;
  error: string | null;
  stats: {
    sessionsFound: number;
    sessionsWithSeats: number;
    sessionsCreated: number;
    sessionsUpdated: number;
  } | null;
}

export default function DashboardPage() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');
  const [schedulerEnabled, setSchedulerEnabled] = useState(false);
  const [nextSync, setNextSync] = useState<string | null>(null);

  useEffect(() => {
    fetchSyncStatus();
    fetchSchedulerStatus();
  }, []);

  async function fetchSchedulerStatus() {
    try {
      const res = await fetch('/api/scheduler/status');
      const data = await res.json();
      setSchedulerEnabled(data.enabled);
      const syncJob = data.jobs?.find((j: any) => j.name === 'syncLearnPlusSessions');
      if (syncJob?.schedule) {
        const match = syncJob.schedule.match(/\*\/(\d+)/);
        if (match) {
          setNextSync(`in ${match[1]} hours`);
        }
      }
    } catch {
      // Scheduler status fetch failed silently
    }
  }

  async function fetchSyncStatus() {
    try {
      const res = await fetch('/api/scraper/status');
      const data = await res.json();
      setSyncStatus(data);
    } catch {
      // Status fetch failed silently
    }
  }

  async function handleSync() {
    setIsSyncing(true);
    setSyncMessage('');
    try {
      const res = await fetch('/api/scraper/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ manualTrigger: true }),
      });
      const data = await res.json();
      if (data.success) {
        setSyncMessage(
          `Synced ${data.stats.sessionsCreated} new sessions, updated ${data.stats.sessionsUpdated} sessions`
        );
        await fetchSyncStatus();
      } else {
        setSyncMessage(`Sync failed: ${data.error || 'Unknown error'}`);
      }
    } catch {
      setSyncMessage('Sync failed: Network error');
    } finally {
      setIsSyncing(false);
    }
  }

  function getLastSyncLabel(): string {
    if (!syncStatus?.startedAt) return 'Never';
    const diff = Date.now() - new Date(syncStatus.startedAt).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hours ago`;
  }

  const cardStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: SF_SPACING.xl,
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    textDecoration: 'none',
  };

  const cardHoverStyle: React.CSSProperties = {
    ...cardStyle,
    transform: 'translateY(-2px)',
    boxShadow: SF_SHADOWS.elevated,
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: SF_SPACING.xl,
    marginTop: '30px',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '10px',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    color: SF_COLORS.textSecondary,
  };

  const cardTitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.heading,
    fontWeight: '600',
    color: SF_COLORS.textPrimary,
    marginBottom: SF_SPACING.sm,
  };

  const cardDescriptionStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.small,
    color: SF_COLORS.textSecondary,
    lineHeight: '1.5',
  };

  const iconStyle: React.CSSProperties = {
    fontSize: '32px',
    marginBottom: SF_SPACING.md,
  };

  const syncSectionStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: '20px 24px',
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
    marginTop: SF_SPACING.xl,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SF_SPACING.md,
  };

  const syncButtonStyle: React.CSSProperties = {
    backgroundColor: isSyncing ? SF_COLORS.textSecondary : SF_COLORS.primary,
    color: 'white',
    border: 'none',
    borderRadius: SF_BORDER_RADIUS.small,
    padding: '10px 20px',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '500',
    cursor: isSyncing ? 'not-allowed' : 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: SF_SPACING.sm,
  };

  const cards = [
    { title: 'Sessions', description: 'Manage learning sessions', icon: '📚', href: '/sessions' },
    { title: 'Channels', description: 'View Slack channels', icon: '💬', href: '/channels' },
    { title: 'BlockKit Builder', description: 'Create interactive blocks', icon: '🧩', href: '/blockkit-builder' },
    { title: 'Analytics', description: 'View performance metrics', icon: '📊', href: '/analytics' },
    { title: 'Settings', description: 'Configure preferences', icon: '⚙️', href: '/settings' },
  ];

  return (
    <div>
      <div>
        <h1 style={titleStyle}>Welcome to Dashboard</h1>
        <p style={subtitleStyle}>Select an option to get started</p>
      </div>

      <div style={syncSectionStyle}>
        <div>
          <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.body, fontWeight: '600', color: SF_COLORS.textPrimary, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: SF_SPACING.sm }}>
            Learn++ Sync
            {schedulerEnabled && (
              <span style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, backgroundColor: '#E6F7EE', color: SF_COLORS.success, padding: '2px 8px', borderRadius: '10px', fontWeight: '500' }}>
                Auto-sync enabled
              </span>
            )}
          </div>
          <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary }}>
            Last Sync: {getLastSyncLabel()}
            {syncStatus?.status === 'COMPLETED' && syncStatus.stats && (
              <span style={{ marginLeft: SF_SPACING.md }}>
                ({syncStatus.stats.sessionsFound} found, {syncStatus.stats.sessionsCreated} created)
              </span>
            )}
          </div>
          {nextSync && schedulerEnabled && (
            <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary, marginTop: '2px' }}>
              Next scheduled sync: {nextSync} &middot; <a href="/settings" style={{ color: SF_COLORS.primary, textDecoration: 'none' }}>Configure</a>
            </div>
          )}
          {syncMessage && (
            <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: syncMessage.includes('failed') ? SF_COLORS.error : SF_COLORS.success, marginTop: '4px' }}>
              {syncMessage}
            </div>
          )}
        </div>
        <button onClick={handleSync} disabled={isSyncing} style={syncButtonStyle}>
          {isSyncing && (
            <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite', width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
          )}
          {isSyncing ? 'Syncing...' : 'Sync Now'}
        </button>
      </div>

      <div style={gridStyle}>

      {/* Slack Connection Status */}
      <div style={{ marginBottom: SF_SPACING.xl }}>
        <h2 style={{ ...SF_TYPOGRAPHY.heading, marginBottom: SF_SPACING.lg }}>🔗 Slack Integration</h2>
        <SlackConnectionStatus />
      </div>
      <div style={gridStyle}>
        {cards.map((card) => (
          <a
            key={card.href}
            href={card.href}
            style={cardStyle}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, cardHoverStyle);
            }}
            onMouseLeave={(e) => {
              Object.assign(e.currentTarget.style, cardStyle);
            }}
          >
            <div style={iconStyle}>{card.icon}</div>
            <h3 style={cardTitleStyle}>{card.title}</h3>
            <p style={cardDescriptionStyle}>{card.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
