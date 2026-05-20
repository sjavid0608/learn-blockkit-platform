'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  AreaChart
} from 'recharts';

const COLORS = ['#00A1DF', '#00396B', '#FF6600', '#00A550', '#C23030'];

interface EnrollmentChartProps {
  data: Array<{ date: string; enrollments: number; views: number }>;
}

export function EnrollmentTrendChart({ data }: EnrollmentChartProps) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#16325C' }}>
        📈 Enrollment Trends
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00A1DF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#00A1DF" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="enrollments"
            stroke="#00A1DF"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorEnrollments)"
            name="Daily Enrollments"
          />
          <Area
            type="monotone"
            dataKey="views"
            stroke="#FF6600"
            strokeWidth={2}
            fillOpacity={0.3}
            fill="#FF6600"
            name="Block Kit Views"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

interface ChannelComparisonProps {
  data: Array<{ name: string; publications: number; clicks: number }>;
}

export function ChannelComparisonChart({ data }: ChannelComparisonProps) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#16325C' }}>
        💬 Channel Performance
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <Legend />
          <Bar dataKey="publications" fill="#00A1DF" name="Publications" />
          <Bar dataKey="clicks" fill="#FF6600" name="Clicks" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

interface SessionPopularityProps {
  data: Array<{ name: string; value: number }>;
}

export function SessionPopularityChart({ data }: SessionPopularityProps) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#16325C' }}>
        ⭐ Most Popular Sessions
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

interface EngagementMetricsProps {
  data: Array<{ metric: string; value: number; trend: number }>;
}

export function EngagementMetricsGrid({ data }: EngagementMetricsProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '20px'
      }}
    >
      {data.map((item, idx) => (
        <div
          key={idx}
          style={{
            background: '#fff',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '16px'
          }}
        >
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>
            {item.metric}
          </div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#00A1DF', marginBottom: '8px' }}>
            {item.value}
          </div>
          <div
            style={{
              fontSize: '12px',
              color: item.trend >= 0 ? '#00A550' : '#C23030'
            }}
          >
            {item.trend >= 0 ? '📈' : '📉'} {Math.abs(item.trend)}% from last period
          </div>
        </div>
      ))}
    </div>
  );
}
