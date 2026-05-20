'use client';

export function SearchBar() {
  return (
    <input
      type="text"
      placeholder="🔍 Search sessions, channels..."
      disabled
      style={{
        width: '300px',
        maxWidth: '100%',
        padding: '10px 12px',
        border: '1px solid #00A1DF',
        borderRadius: '4px',
        fontSize: '14px',
        boxSizing: 'border-box',
        opacity: 0.6,
      }}
      title="Search functionality coming soon"
    />
  );
}
