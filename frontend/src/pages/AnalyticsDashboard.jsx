// frontend/src/pages/AnalyticsDashboard.jsx
// Redesigned to match Lokomax dashboard reference — Plum/Milk theme + Dark Mode Toggle

import { useState, useEffect } from 'react';
import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Package, Users, AlertCircle, ChevronRight, Calendar,
  BarChart3, ArrowUpRight, ArrowDownRight, Search, Sun, Moon
} from 'lucide-react';
import { fetchAnalyticsByDateRange } from '../components/core/AnalyticsFunction';
import InventoryAnalyticsDashboard from '../components/InventoryAnalyticsDashboard';
import { SkeletonStatCard, SkeletonChart, SkeletonTable, SkeletonPieChart } from '../components/skeleton/UnifiedSkeleton';

// ─── THEMES ───────────────────────────────────────────────────────────────────
const LIGHT_THEME = {
  bg: '#FFF3E6',           // MILK
  cardBg: 'white',
  cardBorder: '#ecdbc6',
  cardSoft: '#f5e8d8',
  primary: '#381932',      // PLUM
  textMuted: '#9a7a87',
  textSub: '#6b4a5a',
  accent: '#c9a87c',
  chartColors: ['#381932', '#7a4060', '#c9a87c', '#e8d0a8', '#9a6a7a', '#6b4a5a'],
};

const DARK_THEME = {
  bg: '#1a0d16',
  cardBg: '#2a1422',
  cardBorder: '#4a2a3a',
  cardSoft: '#321828',
  primary: '#FFF3E6',      // MILK
  textMuted: '#b08a9a',
  textSub: '#d4a8bc',
  accent: '#c9a87c',
  chartColors: ['#FFF3E6', '#e8d0b8', '#c9a87c', '#a87a5a', '#d4a8bc', '#b08a9a'],
};

// ─── DATE HELPERS ─────────────────────────────────────────────────────────────
const getDateRange = (days) => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days + 1);
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { startDate: start, endDate: end };
};

const getCustomDateRange = (s, e) => {
  const start = new Date(s); start.setHours(0, 0, 0, 0);
  const end = new Date(e); end.setHours(23, 59, 59, 999);
  return { startDate: start, endDate: end };
};

// ─── DARK MODE TOGGLE ─────────────────────────────────────────────────────────
const DarkModeToggle = ({ isDark, onToggle, T }) => (
  <button
    onClick={onToggle}
    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all"
    style={{
      background: T.cardBg,
      border: `1px solid ${T.cardBorder}`,
      color: T.primary,
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    }}
    aria-label="Toggle dark mode"
  >
    <span
      className="relative inline-flex items-center w-10 h-5 rounded-full transition-colors duration-300"
      style={{ background: isDark ? T.accent : T.textMuted }}
    >
      <span
        className="absolute w-4 h-4 rounded-full transition-transform duration-300 flex items-center justify-center"
        style={{
          background: T.cardBg,
          transform: isDark ? 'translateX(22px)' : 'translateX(2px)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      >
        {isDark
          ? <Moon size={9} style={{ color: T.accent }} />
          : <Sun size={9} style={{ color: T.textMuted }} />
        }
      </span>
    </span>
    <span style={{ color: T.textSub, fontSize: 12 }}>{isDark ? 'Dark' : 'Light'}</span>
  </button>
);

// ─── MINI STAT CARD ───────────────────────────────────────────────────────────
const MiniStatCard = ({ label, value, change, changeLabel, accent, T }) => {
  const isPos = change >= 0;
  return (
    <div className="rounded-2xl p-4 flex flex-col gap-2" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>{label}</span>
        <span className="w-3 h-3 rounded-sm" style={{ background: accent }} />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold" style={{ color: T.primary }}>{value}</span>
        <span className={`text-xs font-semibold flex items-center gap-0.5 ${isPos ? 'text-emerald-500' : 'text-red-400'}`}>
          {isPos ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(change).toFixed(1)}%
        </span>
      </div>
      <div className="h-0.5 rounded-full" style={{ background: accent, opacity: 0.4 }} />
      <span className="text-xs" style={{ color: T.textMuted }}>{changeLabel}</span>
    </div>
  );
};

// ─── KPI CARD ─────────────────────────────────────────────────────────────────
const KPICard = ({ title, value, subtitle, icon: Icon, trend, accent, T }) => (
  <div className="rounded-2xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}`, boxShadow: '0 1px 4px rgba(56,25,50,0.06)' }}>
    <div className="flex items-start justify-between">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider mb-1 truncate" style={{ color: T.textMuted }}>{title}</p>
        <h3 className="text-2xl lg:text-3xl font-bold truncate" style={{ color: T.primary }}>{value}</h3>
        {subtitle && <p className="text-xs mt-1 truncate" style={{ color: T.textSub }}>{subtitle}</p>}
      </div>
      <div className="p-3 rounded-xl shrink-0 ml-3" style={{ background: accent || T.primary }}>
        <Icon className="w-5 h-5" style={{ color: T.bg }} />
      </div>
    </div>
    {trend !== null && trend !== undefined && (
      <div className="flex items-center gap-1.5 pt-1 border-t" style={{ borderColor: T.cardBorder }}>
        {trend > 0 ? <TrendingUp className="w-3.5 h-3.5 shrink-0 text-emerald-500" /> : trend < 0 ? <TrendingDown className="w-3.5 h-3.5 shrink-0 text-red-400" /> : null}
        <span className={`text-xs font-semibold ${trend > 0 ? 'text-emerald-500' : trend < 0 ? 'text-red-400' : ''}`} style={trend === 0 ? { color: T.textMuted } : {}}>
          {trend === 0 ? '0.0%' : `${Math.abs(trend).toFixed(1)}%`}
        </span>
        <span className="text-xs" style={{ color: T.textMuted }}>vs previous period</span>
      </div>
    )}
  </div>
);

// ─── CUSTOM DONUT LABEL ───────────────────────────────────────────────────────
const DonutCenter = ({ cx, cy, totalRevenue, T }) => (
  <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
    <tspan x={cx} dy="-8" fontSize="11" fill={T.textMuted} fontWeight="600">TOTAL</tspan>
    <tspan x={cx} dy="20" fontSize="16" fill={T.primary} fontWeight="700">₹{(totalRevenue / 1000).toFixed(1)}K</tspan>
  </text>
);

// ─── TIME FILTER TABS ─────────────────────────────────────────────────────────
const TIME_PRESETS = [
  { label: 'Today', days: 1 },
  { label: '7 Days', days: 7 },
  { label: 'Month', days: 30 },
  { label: '3 Months', days: 90 },
  { label: 'Year', days: 365 },
];

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState(7);
  const [activePreset, setActivePreset] = useState('7 Days');
  const [rangeMode, setRangeMode] = useState('preset');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Dark mode: default to device preference ──────────────────────────────
  const [isDark, setIsDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  // Listen for system preference changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setIsDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const T = isDark ? DARK_THEME : LIGHT_THEME;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        let dateRange;
        if (rangeMode === 'custom' && customStartDate && customEndDate) {
          dateRange = getCustomDateRange(customStartDate, customEndDate);
        } else {
          dateRange = getDateRange(timeRange);
        }
        const data = await fetchAnalyticsByDateRange(dateRange.startDate, dateRange.endDate);
        setAnalytics(data);
      } catch (err) {
        setError('Failed to load analytics. Please check if the API is running.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [timeRange, rangeMode, customStartDate, customEndDate]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: T.bg }}>
        <div className="rounded-2xl p-8 max-w-md w-full text-center" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
          <AlertCircle className="w-12 h-12 mx-auto mb-4" style={{ color: T.primary }} />
          <h2 className="text-xl font-bold mb-2" style={{ color: T.primary }}>Error Loading Data</h2>
          <p className="text-sm mb-4" style={{ color: T.textSub }}>{error}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-2.5 rounded-xl text-sm font-semibold" style={{ background: T.primary, color: T.bg }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-6 transition-colors duration-300" style={{ background: T.bg }}>
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: T.primary }}>Analytics Dashboard</h1>
            <p className="text-sm mt-0.5" style={{ color: T.textSub }}>Real-time business insights and performance metrics</p>
          </div>

          {/* Dark Mode Toggle */}
          {/* <DarkModeToggle isDark={isDark} onToggle={() => setIsDark(d => !d)} T={T} /> */}
        </div>

        {/* ── TIME FILTER TABS ── */}
        <div className="flex items-center gap-1 p-1 rounded-xl w-fit" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
          {TIME_PRESETS.map(({ label, days }) => (
            <button
              key={label}
              onClick={() => { setTimeRange(days); setActivePreset(label); setRangeMode('preset'); }}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={activePreset === label
                ? { background: T.primary, color: T.bg }
                : { color: T.textSub, background: 'transparent' }
              }
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => { setRangeMode(rangeMode === 'custom' ? 'preset' : 'custom'); }}
            className="px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5"
            style={rangeMode === 'custom' ? { background: T.primary, color: T.bg } : { color: T.textSub }}
          >
            <Calendar size={14} />
            Custom
          </button>
        </div>

        {/* ── CUSTOM DATE INPUTS ── */}
        {rangeMode === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: T.textMuted }}>Start Date</label>
              <input type="date" value={customStartDate} onChange={e => setCustomStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm" style={{ border: `1px solid ${T.cardBorder}`, color: T.primary, background: T.bg }} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: T.textMuted }}>End Date</label>
              <input type="date" value={customEndDate} onChange={e => setCustomEndDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm" style={{ border: `1px solid ${T.cardBorder}`, color: T.primary, background: T.bg }} />
            </div>
          </div>
        )}

        {/* ── SKELETON ── */}
        {loading ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <SkeletonStatCard showTrend /><SkeletonStatCard showTrend /><SkeletonStatCard showTrend /><SkeletonStatCard showTrend />
            </div>
            <SkeletonChart height={320} showTitle showLegend />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <SkeletonTable rows={5} columns={4} />
              <SkeletonTable rows={5} columns={3} />
            </div>
          </>
        ) : analytics && (
          <>
            {/* ── ROW 2: SALES TREND + DONUT + MINI STATS ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Sales Trend Chart — 7 cols */}
              <div className="lg:col-span-7 rounded-2xl p-5" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold" style={{ color: T.primary }}>Sales Trend</h2>
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: T.cardSoft, color: T.primary }}>
                    {activePreset === 'Custom' ? 'Custom Range' : activePreset}
                  </span>
                </div>
                {analytics.salesData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={analytics.salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 6" stroke={T.cardBorder} />
                      <XAxis dataKey="date" tick={{ fontSize: 11, fill: T.textMuted }} axisLine={false} tickLine={false}
                        angle={timeRange > 30 ? -45 : 0} textAnchor={timeRange > 30 ? 'end' : 'middle'} height={timeRange > 30 ? 70 : 30} />
                      <YAxis tick={{ fontSize: 11, fill: T.textMuted }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: T.cardBg, border: `1px solid ${T.cardBorder}`, borderRadius: 12, fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
                        labelStyle={{ color: T.primary, fontWeight: 600 }}
                        formatter={(v) => `₹${v.toLocaleString()}`}
                      />
                      <Legend wrapperStyle={{ fontSize: 12, color: T.textMuted }} />
                      <Line type="monotone" dataKey="revenue" stroke={T.primary} strokeWidth={2.5} name="Revenue (₹)" dot={timeRange <= 30 ? { r: 3, fill: T.primary } : false} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="profit" stroke={T.accent} strokeWidth={2.5} name="Profit (₹)" dot={timeRange <= 30 ? { r: 3, fill: T.accent } : false} activeDot={{ r: 5 }} strokeDasharray="5 3" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-64 text-sm" style={{ color: T.textMuted }}>No sales data for this period</div>
                )}
              </div>

              {/* Donut + Mini Stats — 5 cols */}
              <div className="lg:col-span-5 flex flex-col gap-4">

                {/* Donut Revenue */}
                <div className="rounded-2xl p-5 flex flex-col" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold" style={{ color: T.primary }}>Revenue Mix</h2>
                  </div>
                  {analytics.productMix.length > 0 ? (
                    <div className="relative">
                      <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                          <Pie data={analytics.productMix} cx="50%" cy="50%" innerRadius={48} outerRadius={72}
                            dataKey="value" paddingAngle={3}>
                            {analytics.productMix.map((_, i) => (
                              <Cell key={i} fill={T.chartColors[i % T.chartColors.length]} />
                            ))}
                          </Pie>
                          <DonutCenter cx="50%" cy="50%" totalRevenue={analytics.kpis.totalRevenue} T={T} />
                          <Tooltip formatter={(v) => `${v.toFixed(1)}%`} contentStyle={{ background: T.cardBg, border: `1px solid ${T.cardBorder}`, borderRadius: 10, fontSize: 11 }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
                        {analytics.productMix.slice(0, 4).map((item, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: T.chartColors[i % T.chartColors.length] }} />
                            <span className="text-[10px] truncate max-w-[70px]" style={{ color: T.textSub }}>{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-40 text-sm" style={{ color: T.textMuted }}>No product data</div>
                  )}
                </div>

                {/* Mini Stat Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <MiniStatCard label="Total Orders" value={analytics.kpis.totalSales} change={analytics.kpis.growthRate} changeLabel="vs prev period" accent={T.primary} T={T} />
                  <MiniStatCard label="Profit Margin" value={`${analytics.kpis.profitMargin.toFixed(0)}%`} change={analytics.kpis.profitMargin - 20} changeLabel="target: 20%" accent={T.accent} T={T} />
                </div>
              </div>
            </div>

            {/* ── ROW 3: TOP PRODUCTS + SALESPERSON ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

              {/* Top Products Table */}
              {analytics.topProducts && analytics.topProducts.length > 0 && (
                <div className="rounded-2xl overflow-hidden" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
                  <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: T.cardBorder, background: T.cardSoft }}>
                    <div className="flex items-center gap-2.5">
                      <Package size={16} style={{ color: T.primary }} />
                      <h2 className="text-sm font-bold" style={{ color: T.primary }}>Top Products</h2>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: T.primary, color: T.bg }}>
                      Top {analytics.topProducts.length}
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr style={{ background: T.cardSoft, borderBottom: `1px solid ${T.cardBorder}` }}>
                          <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>#</th>
                          <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Product</th>
                          <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Revenue</th>
                          <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Margin</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.topProducts.slice(0, 6).map((product, idx) => (
                          <tr key={idx} className="transition-colors" style={{ borderBottom: `1px solid ${T.cardBorder}` }}
                            onMouseEnter={e => e.currentTarget.style.background = T.cardSoft}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                            <td className="px-5 py-3.5">
                              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                                style={{ background: idx === 0 ? T.primary : idx === 1 ? T.textSub : T.cardSoft, color: idx < 2 ? T.bg : T.primary }}>
                                {idx + 1}
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <p className="text-sm font-semibold truncate max-w-[130px]" style={{ color: T.primary }}>{product.name}</p>
                              <p className="text-xs" style={{ color: T.textMuted }}>{product.items_sold} sold</p>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className="text-sm font-bold" style={{ color: T.primary }}>₹{(product.revenue / 1000).toFixed(1)}K</span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: product.margin > 20 ? '#1a3a2a' : T.cardSoft, color: product.margin > 20 ? '#4ade80' : T.primary }}>
                                {product.margin.toFixed(0)}%
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Salesperson Performance Table */}
              {analytics.salespersonPerformance && analytics.salespersonPerformance.length > 0 && (
                <div className="rounded-2xl overflow-hidden" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
                  <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: T.cardBorder, background: T.cardSoft }}>
                    <div className="flex items-center gap-2.5">
                      <Users size={16} style={{ color: T.primary }} />
                      <h2 className="text-sm font-bold" style={{ color: T.primary }}>Sales Team</h2>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: T.primary, color: T.bg }}>
                      {analytics.salespersonPerformance.length} members
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr style={{ background: T.cardSoft, borderBottom: `1px solid ${T.cardBorder}` }}>
                          <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Name</th>
                          <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Sales</th>
                          <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Orders</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.salespersonPerformance.slice(0, 6).map((person, idx) => (
                          <tr key={idx} className="transition-colors" style={{ borderBottom: `1px solid ${T.cardBorder}` }}
                            onMouseEnter={e => e.currentTarget.style.background = T.cardSoft}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                                  style={{ background: idx === 0 ? T.primary : T.cardSoft, color: idx === 0 ? T.bg : T.primary }}>
                                  {person.name?.charAt(0)?.toUpperCase() || '?'}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold" style={{ color: T.primary }}>{person.name}</p>
                                  {idx === 0 && <span className="text-[10px] font-semibold" style={{ color: T.accent }}>⭐ Top Performer</span>}
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className="text-sm font-bold" style={{ color: T.primary }}>₹{(person.revenue / 1000).toFixed(1)}K</span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: T.cardSoft, color: T.primary }}>
                                {person.transactions}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* ── ROW 4: SUPPLIER RELIABILITY ── */}
            {analytics.suppliers && analytics.suppliers.length > 0 && (
              <div className="rounded-2xl overflow-hidden" style={{ background: T.cardBg, border: `1px solid ${T.cardBorder}` }}>
                <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: T.cardBorder, background: T.cardSoft }}>
                  <div className="flex items-center gap-2.5">
                    <BarChart3 size={16} style={{ color: T.primary }} />
                    <h2 className="text-sm font-bold" style={{ color: T.primary }}>Supplier Reliability</h2>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr style={{ background: T.cardSoft, borderBottom: `1px solid ${T.cardBorder}` }}>
                        <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Supplier</th>
                        <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Net Supply</th>
                        <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider" style={{ color: T.textMuted }}>Reliability</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.suppliers.map((supplier, idx) => (
                        <tr key={idx} className="transition-colors" style={{ borderBottom: `1px solid ${T.cardBorder}` }}
                          onMouseEnter={e => e.currentTarget.style.background = T.cardSoft}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                                style={{ background: T.cardSoft, color: T.primary }}>
                                {supplier.name?.charAt(0)?.toUpperCase()}
                              </div>
                              <span className="text-sm font-medium" style={{ color: T.primary }}>{supplier.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <span className="text-sm font-bold" style={{ color: T.primary }}>₹{(supplier.netAmount / 1000).toFixed(0)}K</span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-20 h-1.5 rounded-full overflow-hidden" style={{ background: T.cardBorder }}>
                                <div className="h-full rounded-full transition-all" style={{ width: `${supplier.reliability}%`, background: supplier.reliability > 80 ? '#22c55e' : supplier.reliability > 50 ? T.accent : '#ef4444' }} />
                              </div>
                              <span className="text-xs font-semibold" style={{ color: T.primary }}>{supplier.reliability.toFixed(0)}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── ROW 5: INVENTORY ANALYTICS ── */}
            <div className="mt-4">
              <InventoryAnalyticsDashboard timeRange={timeRange} />
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes shimmer { 100% { transform: translateX(100%); } }
      `}</style>
    </div>
  );
};

export default AnalyticsDashboard;