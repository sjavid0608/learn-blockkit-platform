import './skeleton.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
  count?: number;
}

export function Skeleton({
  width = '100%',
  height = '20px',
  circle = false,
  count = 1
}: SkeletonProps) {
  const skeletons = Array.from({ length: count }).map((_, i) => (
    <div
      key={i}
      className="skeleton"
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius: circle ? '50%' : '4px',
        marginBottom: i < count - 1 ? '8px' : '0'
      }}
    />
  ));

  return <>{skeletons}</>;
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px'
          }}
        >
          {Array.from({ length: 4 }).map((_, j) => (
            <Skeleton key={j} height="30px" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            background: '#fff',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '16px'
          }}
        >
          <Skeleton height="16px" width="80%" />
          <Skeleton height="12px" width="60%" />
          <Skeleton height="12px" width="70%" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px' }}>
      <Skeleton height="20px" width="150px" />
      <div style={{ marginTop: '20px', height: '300px' }}>
        <Skeleton height="100%" />
      </div>
    </div>
  );
}
