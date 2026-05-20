'use client';

import { useEffect, useState } from 'react';
import { generateBlockKitFromSession, SessionData } from '@/lib/blockkit/generator';
import { BLOCKKIT_TEMPLATES } from '@/lib/blockkit/templates';
import BlockKitPreview from '@/components/blockkit/BlockKitPreview';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from '@/config/salesforce-theme';

interface BlockKit {
  id: string;
  name: string;
  description?: string;
  status: string;
  version: number;
}

interface Session {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  status: string;
}

interface Channel {
  id: string;
  name: string;
  channelId: string;
  isActive: boolean;
}

interface PublicationRecord {
  id: string;
  blockKitId: string;
  channelId: string;
  status: string;
  publishedAt: string;
  blockkit?: { id: string; name: string };
}

export default function BlockKitBuilderPage() {
  const [blockkits, setBlockkits] = useState<BlockKit[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [selectedChannelIds, setSelectedChannelIds] = useState<string[]>([]);
  const [generatedBlocks, setGeneratedBlocks] = useState<any[] | null>(null);
  const [publications, setPublications] = useState<PublicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [lastCreatedBlockKitId, setLastCreatedBlockKitId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blockkitsRes, sessionsRes, channelsRes, pubsRes] = await Promise.all([
          fetch('/api/blockkits'),
          fetch('/api/sessions'),
          fetch('/api/slack/channels'),
          fetch('/api/publications'),
        ]);
        const blockkitsData = await blockkitsRes.json();
        const sessionsData = await sessionsRes.json();
        const channelsData = await channelsRes.json();
        const pubsData = await pubsRes.json();
        setBlockkits(Array.isArray(blockkitsData) ? blockkitsData : []);
        setSessions(Array.isArray(sessionsData) ? sessionsData : []);
        setChannels(Array.isArray(channelsData) ? channelsData : []);
        setPublications(Array.isArray(pubsData) ? pubsData : []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGenerate = () => {
    setMessage(null);
    const session = sessions.find(s => s.id === selectedSessionId);
    if (!session) {
      setMessage({ type: 'error', text: 'Please select a session first.' });
      return;
    }

    const sessionData: SessionData = {
      id: session.id,
      title: session.title,
      description: session.description,
      startDate: session.startDate,
      endDate: session.endDate,
      status: session.status,
      instructor: 'Admin User',
      availableSeats: 15,
      totalSeats: 30,
      category: 'Learning',
      tags: ['slack', 'blockkit'],
      enrollmentLink: `https://learn.example.com/enroll/${session.id}`,
    };

    let result;
    if (selectedTemplate) {
      const template = BLOCKKIT_TEMPLATES.find(t => t.name === selectedTemplate);
      if (template) {
        result = template.generate(sessionData);
      } else {
        result = generateBlockKitFromSession(sessionData);
      }
    } else {
      result = generateBlockKitFromSession(sessionData);
    }

    setGeneratedBlocks(result.blocks);
    setMessage({ type: 'success', text: 'Block Kit generated successfully!' });
  };

  const handleCreate = async () => {
    if (!generatedBlocks) {
      setMessage({ type: 'error', text: 'Generate a Block Kit first.' });
      return;
    }

    const session = sessions.find(s => s.id === selectedSessionId);
    setSaving(true);
    setMessage(null);

    try {
      const response = await fetch('/api/blockkits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: session ? `${session.title} - BlockKit` : 'New BlockKit',
          description: session?.description || 'Generated from Block Kit Builder',
          blocks: JSON.stringify(generatedBlocks),
          channelId: channels.length > 0 ? channels[0].id : 'default-channel',
          status: 'draft',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save BlockKit');
      }

      const newBlockkit = await response.json();
      setBlockkits(prev => [...prev, newBlockkit]);
      setLastCreatedBlockKitId(newBlockkit.id);
      setMessage({ type: 'success', text: 'BlockKit created successfully! You can now publish it to channels.' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save BlockKit. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleChannelToggle = (channelId: string) => {
    setSelectedChannelIds(prev =>
      prev.includes(channelId)
        ? prev.filter(id => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handlePublish = async () => {
    if (!lastCreatedBlockKitId) {
      setMessage({ type: 'error', text: 'Create a BlockKit first before publishing.' });
      return;
    }
    if (selectedChannelIds.length === 0) {
      setMessage({ type: 'error', text: 'Select at least one channel to publish to.' });
      return;
    }

    setPublishing(true);
    setMessage(null);

    try {
      const response = await fetch('/api/slack/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blockKitId: lastCreatedBlockKitId,
          channelIds: selectedChannelIds,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to publish');
      }

      const data = await response.json();
      setMessage({ type: 'success', text: `Published to ${data.publications.length} channel(s) successfully!` });

      const pubsRes = await fetch('/api/publications');
      const pubsData = await pubsRes.json();
      setPublications(Array.isArray(pubsData) ? pubsData : []);
      setSelectedChannelIds([]);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to publish. Please try again.' });
    } finally {
      setPublishing(false);
    }
  };

  const titleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.title,
    fontWeight: 'bold',
    color: SF_COLORS.textPrimary,
    marginBottom: '30px',
  };

  const containerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
  };

  const sectionStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.cardBackground,
    borderRadius: SF_BORDER_RADIUS.medium,
    padding: SF_SPACING.xl,
    boxShadow: SF_SHADOWS.card,
    border: `1px solid ${SF_COLORS.border}`,
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: SF_TYPOGRAPHY.fontSize.heading,
    fontWeight: '600',
    color: SF_COLORS.textPrimary,
    marginBottom: '20px',
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: SF_SPACING.lg,
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: SF_SPACING.sm,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    fontWeight: '500',
    color: SF_COLORS.textPrimary,
  };

  const selectStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    border: `1px solid ${SF_COLORS.border}`,
    borderRadius: SF_BORDER_RADIUS.small,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    boxSizing: 'border-box',
    backgroundColor: SF_COLORS.cardBackground,
    color: SF_COLORS.textPrimary,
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
    marginRight: '10px',
  };

  const secondaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: SF_COLORS.success,
  };

  const publishButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: SF_COLORS.accent,
    marginTop: SF_SPACING.md,
  };

  const listStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
  };

  const listItemStyle: React.CSSProperties = {
    backgroundColor: SF_COLORS.background,
    border: `1px solid ${SF_COLORS.border}`,
    borderRadius: SF_BORDER_RADIUS.small,
    padding: SF_SPACING.md,
    marginBottom: SF_SPACING.md,
  };

  const messageStyle: React.CSSProperties = {
    padding: '12px 16px',
    borderRadius: SF_BORDER_RADIUS.small,
    marginBottom: SF_SPACING.lg,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
  };

  const successStyle: React.CSSProperties = {
    ...messageStyle,
    backgroundColor: '#E6F7EE',
    color: SF_COLORS.success,
    border: `1px solid ${SF_COLORS.success}`,
  };

  const errorStyle: React.CSSProperties = {
    ...messageStyle,
    backgroundColor: '#FDEDED',
    color: SF_COLORS.error,
    border: `1px solid ${SF_COLORS.error}`,
  };

  const loadingStyle: React.CSSProperties = {
    padding: '40px',
    textAlign: 'center',
    color: SF_COLORS.textSecondary,
  };

  const checkboxContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: SF_SPACING.sm,
    marginBottom: SF_SPACING.md,
  };

  const checkboxLabelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: SF_SPACING.sm,
    fontSize: SF_TYPOGRAPHY.fontSize.body,
    color: SF_COLORS.textPrimary,
    cursor: 'pointer',
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: SF_TYPOGRAPHY.fontSize.small,
  };

  const thStyle: React.CSSProperties = {
    textAlign: 'left',
    padding: '8px 12px',
    backgroundColor: SF_COLORS.background,
    borderBottom: `1px solid ${SF_COLORS.border}`,
    fontWeight: '600',
    color: SF_COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const tdStyle: React.CSSProperties = {
    padding: '8px 12px',
    borderBottom: `1px solid ${SF_COLORS.border}`,
    color: SF_COLORS.textSecondary,
  };

  if (loading) {
    return <div style={loadingStyle}>Loading BlockKits...</div>;
  }

  return (
    <div>
      <h1 style={titleStyle}>BlockKit Builder</h1>

      {message && (
        <div style={message.type === 'success' ? successStyle : errorStyle}>
          {message.text}
        </div>
      )}

      <div style={containerStyle}>
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Generate Block Kit</h2>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Select Session</label>
            <select
              style={selectStyle}
              value={selectedSessionId}
              onChange={(e) => setSelectedSessionId(e.target.value)}
            >
              <option value="">-- Choose a session --</option>
              {sessions.map((session) => (
                <option key={session.id} value={session.id}>
                  {session.title}
                </option>
              ))}
            </select>
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Template (optional)</label>
            <select
              style={selectStyle}
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            >
              <option value="">Default (Standard)</option>
              {BLOCKKIT_TEMPLATES.map((template) => (
                <option key={template.name} value={template.name}>
                  {template.name} - {template.description}
                </option>
              ))}
            </select>
          </div>

          <div>
            <button style={buttonStyle} onClick={handleGenerate}>
              Generate
            </button>
            <button
              style={secondaryButtonStyle}
              onClick={handleCreate}
              disabled={!generatedBlocks || saving}
            >
              {saving ? 'Saving...' : 'Create BlockKit'}
            </button>
          </div>

          {generatedBlocks && (
            <div style={{ marginTop: SF_SPACING.xl }}>
              <h3 style={{ fontSize: SF_TYPOGRAPHY.fontSize.subheading, fontWeight: '600', color: SF_COLORS.textPrimary, marginBottom: SF_SPACING.md }}>
                Preview
              </h3>
              <BlockKitPreview blocks={generatedBlocks} />
            </div>
          )}

          {lastCreatedBlockKitId && (
            <div style={{ marginTop: SF_SPACING.xl, borderTop: `1px solid ${SF_COLORS.border}`, paddingTop: '20px' }}>
              <h3 style={{ fontSize: SF_TYPOGRAPHY.fontSize.subheading, fontWeight: '600', color: SF_COLORS.textPrimary, marginBottom: SF_SPACING.md }}>
                Publish to Slack
              </h3>

              <div style={formGroupStyle}>
                <label style={labelStyle}>Select Channels</label>
                <div style={checkboxContainerStyle}>
                  {channels.length === 0 ? (
                    <p style={{ color: SF_COLORS.textSecondary, fontSize: SF_TYPOGRAPHY.fontSize.small }}>No channels available</p>
                  ) : (
                    channels.filter(c => c.isActive).map((channel) => (
                      <label key={channel.id} style={checkboxLabelStyle}>
                        <input
                          type="checkbox"
                          checked={selectedChannelIds.includes(channel.id)}
                          onChange={() => handleChannelToggle(channel.id)}
                        />
                        #{channel.name}
                      </label>
                    ))
                  )}
                </div>
              </div>

              <button
                style={publishButtonStyle}
                onClick={handlePublish}
                disabled={publishing || selectedChannelIds.length === 0}
              >
                {publishing ? 'Publishing...' : 'Publish Now'}
              </button>
            </div>
          )}
        </div>

        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>BlockKit Library ({blockkits.length})</h2>
          {blockkits.length === 0 ? (
            <p style={{ color: SF_COLORS.textSecondary }}>No BlockKits created yet</p>
          ) : (
            <ul style={listStyle}>
              {blockkits.map((kit) => (
                <li key={kit.id} style={listItemStyle}>
                  <div style={{ fontWeight: '600', color: SF_COLORS.textPrimary }}>{kit.name}</div>
                  {kit.description && (
                    <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary, marginTop: '4px' }}>
                      {kit.description}
                    </div>
                  )}
                  <div style={{ fontSize: SF_TYPOGRAPHY.fontSize.small, color: SF_COLORS.textSecondary, marginTop: '4px' }}>
                    v{kit.version} &bull; {kit.status}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {generatedBlocks && (
            <div style={{ marginTop: SF_SPACING.xl }}>
              <h3 style={{ fontSize: SF_TYPOGRAPHY.fontSize.subheading, fontWeight: '600', color: SF_COLORS.textPrimary, marginBottom: SF_SPACING.md }}>
                Generated JSON
              </h3>
              <pre
                style={{
                  backgroundColor: SF_COLORS.background,
                  border: `1px solid ${SF_COLORS.border}`,
                  borderRadius: SF_BORDER_RADIUS.small,
                  padding: SF_SPACING.md,
                  fontSize: '11px',
                  overflow: 'auto',
                  maxHeight: '400px',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {JSON.stringify({ blocks: generatedBlocks }, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {publications.length > 0 && (
        <div style={{ ...sectionStyle, marginTop: '30px' }}>
          <h2 style={sectionTitleStyle}>Publications ({publications.length})</h2>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Block Kit</th>
                <th style={thStyle}>Channel</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Published At</th>
              </tr>
            </thead>
            <tbody>
              {publications.map((pub) => (
                <tr key={pub.id}>
                  <td style={tdStyle}>{pub.blockkit?.name || pub.blockKitId}</td>
                  <td style={tdStyle}>{pub.channelId}</td>
                  <td style={tdStyle}>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: SF_TYPOGRAPHY.fontSize.small,
                      fontWeight: '600',
                      backgroundColor: pub.status === 'published' ? '#E6F7EE' : '#FFF3E0',
                      color: pub.status === 'published' ? SF_COLORS.success : SF_COLORS.warning,
                    }}>
                      {pub.status}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    {pub.publishedAt ? new Date(pub.publishedAt).toLocaleString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
