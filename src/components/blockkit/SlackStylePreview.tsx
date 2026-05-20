'use client';

interface Block {
  type: string;
  text?: { text: string; type?: string };
  fields?: Array<{ type: string; text: string }>;
  elements?: Array<{ type: string; text: { text: string }; style?: string; url?: string }>;
  [key: string]: any;
}

interface SlackStylePreviewProps {
  blocks: Block[];
}

export function SlackStylePreview({ blocks }: SlackStylePreviewProps) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #d0d0d0',
        borderRadius: '12px',
        padding: '16px',
        maxWidth: '600px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '13px',
        color: '#2c2d30',
        boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)'
      }}
    >
      {blocks.map((block, idx) => {
        if (block.type === 'header') {
          return (
            <div
              key={idx}
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '16px',
                color: '#1a1a1a'
              }}
            >
              {block.text?.text}
            </div>
          );
        }

        if (block.type === 'divider') {
          return (
            <div
              key={idx}
              style={{
                height: '1px',
                background: '#e0e0e0',
                margin: '12px 0'
              }}
            />
          );
        }

        if (block.type === 'section') {
          if (block.fields) {
            return (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '12px'
                }}
              >
                {block.fields.map((field, i) => (
                  <div key={i} style={{ fontSize: '12px', lineHeight: '1.5' }}>
                    {field.text}
                  </div>
                ))}
              </div>
            );
          }

          if (block.text?.text) {
            return (
              <div
                key={idx}
                style={{
                  marginBottom: '12px',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-wrap'
                }}
              >
                {block.text.text}
              </div>
            );
          }
        }

        if (block.type === 'actions') {
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: '8px',
                marginTop: '16px',
                flexWrap: 'wrap'
              }}
            >
              {block.elements?.map((element, i) => (
                <button
                  key={i}
                  disabled
                  style={{
                    background: element.style === 'primary' ? '#00A1DF' : '#f2f2f2',
                    color: element.style === 'primary' ? 'white' : '#2c2d30',
                    border:
                      element.style === 'primary'
                        ? 'none'
                        : '1px solid #d0d0d0',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'not-allowed',
                    fontSize: '13px',
                    fontWeight: '500',
                    transition: 'all 0.2s'
                  }}
                >
                  {element.text?.text}
                </button>
              ))}
            </div>
          );
        }

        if (block.type === 'context') {
          return (
            <div
              key={idx}
              style={{
                fontSize: '11px',
                color: '#616061',
                marginTop: '8px',
                paddingTop: '8px',
                borderTop: '1px solid #f0f0f0'
              }}
            >
              {block.elements?.map((el, i) => (
                <div key={i}>{el.text?.text}</div>
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

// Info banner above preview
export function PreviewInfo() {
  return (
    <div
      style={{
        background: '#E1F5FE',
        border: '1px solid #00A1DF',
        borderRadius: '4px',
        padding: '12px',
        marginBottom: '16px',
        fontSize: '12px',
        color: '#00396B'
      }}
    >
      ℹ️ This is how your Block Kit will appear in Slack. Users can click buttons to enroll.
    </div>
  );
}
