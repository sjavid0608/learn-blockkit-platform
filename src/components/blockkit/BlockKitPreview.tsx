'use client';

interface BlockKitPreviewProps {
  blocks: any[];
}

function MrkdwnText({ text }: { text: string }) {
  // Parse mrkdwn into React elements (safe rendering without innerHTML)
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return <strong key={i}>{part.slice(1, -1)}</strong>;
        }
        // Handle newlines
        const lines = part.split('\n');
        return lines.map((line, j) => (
          <span key={`${i}-${j}`}>
            {j > 0 && <br />}
            {line}
          </span>
        ));
      })}
    </>
  );
}

export default function BlockKitPreview({ blocks }: BlockKitPreviewProps) {
  const containerStyle: React.CSSProperties = {
    backgroundColor: '#1a1d21',
    borderRadius: '8px',
    padding: '16px',
    fontFamily: 'Slack-Lato, Lato, sans-serif',
    color: '#d1d2d3',
    fontSize: '15px',
    lineHeight: '1.46668',
    maxWidth: '600px',
  };

  const headerStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '8px',
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: '8px',
    padding: '4px 0',
  };

  const fieldGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  };

  const dividerStyle: React.CSSProperties = {
    border: 'none',
    borderTop: '1px solid #383b3f',
    margin: '12px 0',
  };

  const contextStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#9a9b9d',
    marginBottom: '8px',
  };

  const buttonStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '8px 16px',
    borderRadius: '4px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    marginRight: '8px',
    marginBottom: '4px',
    border: 'none',
  };

  const primaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: '#007a5a',
    color: '#ffffff',
  };

  const defaultButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: '#ffffff',
    color: '#1d1c1d',
  };

  const renderBlock = (block: any, index: number) => {
    switch (block.type) {
      case 'header':
        return (
          <div key={index} style={headerStyle}>
            {block.text?.text || ''}
          </div>
        );

      case 'section':
        if (block.fields) {
          return (
            <div key={index} style={{ ...sectionStyle, ...fieldGridStyle }}>
              {block.fields.map((field: any, i: number) => (
                <div key={i}>
                  <MrkdwnText text={field.text || ''} />
                </div>
              ))}
            </div>
          );
        }
        return (
          <div key={index} style={sectionStyle}>
            <MrkdwnText text={block.text?.text || ''} />
          </div>
        );

      case 'divider':
        return <hr key={index} style={dividerStyle} />;

      case 'context':
        return (
          <div key={index} style={contextStyle}>
            {block.elements?.map((el: any, i: number) => (
              <span key={i} style={{ marginRight: '12px' }}>
                <MrkdwnText text={el.text || ''} />
              </span>
            ))}
          </div>
        );

      case 'actions':
        return (
          <div key={index} style={{ marginTop: '8px', marginBottom: '8px' }}>
            {block.elements?.map((el: any, i: number) => (
              <button
                key={i}
                style={el.style === 'primary' ? primaryButtonStyle : defaultButtonStyle}
                onClick={(e) => e.preventDefault()}
              >
                {el.text?.text || 'Button'}
              </button>
            ))}
          </div>
        );

      default:
        return (
          <div key={index} style={{ color: '#9a9b9d', fontStyle: 'italic' }}>
            [{block.type} block]
          </div>
        );
    }
  };

  if (!blocks || blocks.length === 0) {
    return (
      <div style={{ ...containerStyle, textAlign: 'center', color: '#9a9b9d' }}>
        No blocks to preview
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={{ borderLeft: '4px solid #36c5f0', paddingLeft: '12px' }}>
        {blocks.map(renderBlock)}
      </div>
    </div>
  );
}
