// src/components/shared/Charts.jsx
import {
  ResponsiveContainer,
  AreaChart, Area,
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { formatCurrency } from '../../utils/formatters'

// ── Shared chart theme ────────────────────────────────────────
export const CHART_COLORS = {
  plum:    '#5C2E52',
  plumLight:'#9B5E8F',
  cyprus:  '#006B67',
  cyprusLight: '#5ECFCA',
  ocean:   '#2872A1',
  oceanLight: '#CBDDE9',
  warning: '#FBB040',
  danger:  '#FCA5A5',
  grid:    '#2E1E2B',
  axis:    '#6B5E68',
  tooltip: '#1E1520',
}

function CustomTooltip({ active, payload, label, currency = false }) {
  if (!active || !payload?.length) return null
  return (
    <div className="ss-card p-3 shadow-card-lg border-bg-border text-xs min-w-[140px]">
      <p className="text-text-muted mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex justify-between gap-4">
          <span style={{ color: entry.color }}>{entry.name}</span>
          <span className="font-medium text-text-primary text-currency">
            {currency ? formatCurrency(entry.value) : entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Revenue Area Chart ────────────────────────────────────────
export function RevenueAreaChart({ data, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={CHART_COLORS.plum}  stopOpacity={0.4} />
            <stop offset="100%" stopColor={CHART_COLORS.plum}  stopOpacity={0}   />
          </linearGradient>
          <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={CHART_COLORS.cyprus} stopOpacity={0.4} />
            <stop offset="100%" stopColor={CHART_COLORS.cyprus} stopOpacity={0}   />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="date" tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v, true)} />
        <Tooltip content={<CustomTooltip currency />} />
        <Legend wrapperStyle={{ fontSize: 11, color: CHART_COLORS.axis }} />
        <Area type="monotone" dataKey="revenue" stroke={CHART_COLORS.plumLight}  fill="url(#revenueGrad)" strokeWidth={2} name="Revenue" dot={false} />
        <Area type="monotone" dataKey="profit"  stroke={CHART_COLORS.cyprusLight} fill="url(#profitGrad)"  strokeWidth={2} name="Profit"  dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// ── Grouped Bar Chart ─────────────────────────────────────────
export function SalesBarChart({ data, keys, height = 240 }) {
  const colors = [CHART_COLORS.plumLight, CHART_COLORS.cyprusLight, CHART_COLORS.ocean]
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barSize={12} barGap={3}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v, true)} />
        <Tooltip content={<CustomTooltip currency />} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {keys.map((key, i) => (
          <Bar key={key} dataKey={key} fill={colors[i % colors.length]} radius={[3, 3, 0, 0]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

// ── Line Chart ────────────────────────────────────────────────
export function TrendLineChart({ data, keys, height = 200 }) {
  const colors = [CHART_COLORS.ocean, CHART_COLORS.warning, CHART_COLORS.plumLight]
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
        <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="date" tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {keys.map((key, i) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={colors[i % colors.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

export default RevenueAreaChart
