'use client';

import { useState } from 'react';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

export default function SettingsPage() {
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [syncFrequency, setSyncFrequency] = useState('6h');
  const [autoPublish, setAutoPublish] = useState(true);
  const [publishFrequency, setPublishFrequency] = useState('4h');
  const [triggerStatus, setTriggerStatus] = useState('');
  const [isTriggering, setIsTriggering] = useState(false);

  async function handleTriggerJob(jobName: string, label: string) {
    setIsTriggering(true);
    setTriggerStatus('');
    try {
      const res = await fetch('/api/scheduler/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobName }),
      });
      const data = await res.json();
      if (data.success) {
        setTriggerStatus(`${label} started at ${new Date(data.startedAt).toLocaleTimeString()}`);
      } else {
        setTriggerStatus(`Failed: ${data.error || 'Unknown error'}`);
      }
    } catch {
      setTriggerStatus('Failed: Network error');
    } finally {
      setIsTriggering(false);
    }
  }

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '30px',
  };

  const sectionStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: SF_SPACING.xl,
    marginBottom: '20px',
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.heading,
    fontWeight: '600',
    color: SF_COLORS.textPrimary,
    marginBottom: '20px',
    borderBottom: `1px solid ${SF_COLORS.border}`,
    paddingBottom: SF_SPACING.md,
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '20px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: SF_SPACING.sm,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '500',
    color: SF_COLORS.textPrimary,
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    border: `1px solid ${SF_COLORS.border}`,
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    boxSizing: 'border-box',
    color: SF_COLORS.textPrimary,
  };

  const selectStyle: React.CSSProperties = {
    ...inputStyle,
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.primary,
    color: 'white',
    border: 'none',
    borderRadius: SF_BORDER_RADIUS.small,
    padding: '10px 20px',
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '600',
    cursor: 'pointer',
  };

  const toggleStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: SF_SPACING.md,
  };

  const checkboxStyle: React.CSSProperties = {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: SF_COLORS.primary,
  };

  return (
    <div>
      <h1 style={titleStyle}>Settings</h1>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Account Settings</h2>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Email Address</label>
          <input type="email" style={inputStyle} defaultValue="admin@example.com" disabled />
        </div>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Full Name</label>
          <input type="text" style={inputStyle} defaultValue="Admin User" />
        </div>
        <button style={buttonStyle}>Save Changes</button>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Preferences</h2>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Language</label>
          <select style={selectStyle}>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Timezone</label>
          <select style={selectStyle}>
            <option>UTC</option>
            <option>EST</option>
            <option>PST</option>
          </select>
        </div>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Notifications</h2>
        <div style={{ ...formGroupStyle, ...toggleStyle }}>
          <input type="checkbox" style={checkboxStyle} defaultChecked />
          <label style={{ margin: 0, color: SF_COLORS.textPrimary }}>Email notifications for new sessions</label>
        </div>
        <div style={{ ...formGroupStyle, ...toggleStyle }}>
          <input type="checkbox" style={checkboxStyle} defaultChecked />
          <label style={{ margin: 0, color: SF_COLORS.textPrimary }}>Slack integration enabled</label>
        </div>
        <button style={buttonStyle}>Save Preferences</button>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Automation</h2>

        <div style={{ ...formGroupStyle, ...toggleStyle }}>
          <input
            type="checkbox"
            style={checkboxStyle}
            checked={autoSyncEnabled}
            onChange={(e) => setAutoSyncEnabled(e.target.checked)}
          />
          <label style={{ margin: 0, color: SF_COLORS.textPrimary }}>Enable Auto-Sync</label>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Sync Frequency</label>
          <select
            style={selectStyle}
            value={syncFrequency}
            onChange={(e) => setSyncFrequency(e.target.value)}
          >
            <option value="6h">Every 6 hours</option>
            <option value="8h">Every 8 hours</option>
            <option value="12h">Every 12 hours</option>
            <option value="24h">Every 24 hours</option>
          </select>
        </div>

        <div style={{ ...formGroupStyle, ...toggleStyle }}>
          <input
            type="checkbox"
            style={checkboxStyle}
            checked={autoPublish}
            onChange={(e) => setAutoPublish(e.target.checked)}
          />
          <label style={{ margin: 0, color: SF_COLORS.textPrimary }}>Auto-Publish to Slack</label>
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Publish Frequency</label>
          <select
            style={selectStyle}
            value={publishFrequency}
            onChange={(e) => setPublishFrequency(e.target.value)}
          >
            <option value="2h">Every 2 hours</option>
            <option value="4h">Every 4 hours</option>
            <option value="6h">Every 6 hours</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: SF_SPACING.md, flexWrap: 'wrap', marginTop: SF_SPACING.lg }}>
          <button
            style={{ ...buttonStyle, backgroundColor: SF_COLORS.primary }}
            disabled={isTriggering}
            onClick={() => handleTriggerJob('syncLearnPlusSessions', 'Sync')}
          >
            Run Sync Now
          </button>
          <button
            style={{ ...buttonStyle, backgroundColor: SF_COLORS.accent }}
            disabled={isTriggering}
            onClick={() => handleTriggerJob('autoGenerateBlockKits', 'Block Kit Generation')}
          >
            Generate Block Kits Now
          </button>
          <button
            style={{ ...buttonStyle, backgroundColor: SF_COLORS.success }}
            disabled={isTriggering}
            onClick={() => handleTriggerJob('autoPublishToSlack', 'Publish')}
          >
            Publish Now
          </button>
        </div>

        {triggerStatus && (
          <div style={{ marginTop: SF_SPACING.md, fontSize: SF_TYPOGRAPHY.fontSize.small, color: triggerStatus.includes('Failed') ? SF_COLORS.error : SF_COLORS.success }}>
            {triggerStatus}
          </div>
        )}

        <div style={{ marginTop: SF_SPACING.lg, fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary }}>
          Next sync in {syncFrequency === '6h' ? '6' : syncFrequency === '8h' ? '8' : syncFrequency === '12h' ? '12' : '24'} hours
        </div>
      </div>
    </div>
  );
}
