import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Eye,
  Monitor,
  PenTool,
  RefreshCw,
  Send,
  Smartphone,
  Sparkles,
  Tablet,
  Users,
} from 'lucide-react';

interface CountItem {
  label: string;
  count: number;
}

interface DailyPoint {
  date: string;
  visitors: number;
  created: number;
  shared: number;
}

interface AnalyticsSummary {
  generatedAt: string;
  visitors: {
    last30d: number;
    last24h: number;
    last7d: number;
    totalTracked: number;
  };
  cards: {
    totalCards: number;
    totalViews: number;
    handwrittenCards: number;
    created24h: number;
    created7d: number;
    created30d: number;
    byType: CountItem[];
    byOccasion: CountItem[];
  };
  sharing: {
    totalShared: number;
    totalOpens: number;
    channels: CountItem[];
  };
  devices: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  topPages: CountItem[];
  referrers: CountItem[];
  dailyTrend: DailyPoint[];
}

export default function LiveAnalyticsDashboard() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [authRequired, setAuthRequired] = useState<boolean>(false);
  const [sessionUser, setSessionUser] = useState<string>('');
  const [sessionPass, setSessionPass] = useState<string>('');
  const [signingIn, setSigningIn] = useState<boolean>(false);
  const [hoveredDay, setHoveredDay] = useState<DailyPoint | null>(null);
  const [chartMetric, setChartMetric] = useState<'all' | 'visitors' | 'created' | 'shared'>('all');

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/analytics/track?mode=summary', {
        cache: 'no-store',
        credentials: 'include',
      });
      if (res.status === 401 || res.status === 403) {
        setAuthRequired(true);
        setSummary(null);
        return;
      }
      if (!res.ok) throw new Error('Could not load live analytics.');
      const json = await res.json();
      setAuthRequired(false);
      setSummary(json);
    } catch (err: any) {
      setError(err?.message || 'Analytics unavailable right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSessionUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setError('');
    try {
      const res = await fetch('/api/weddings/admin?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: sessionUser.trim(), password: sessionPass }),
      });
      if (!res.ok) {
        setError('Invalid server admin credentials.');
        return;
      }
      setSessionPass('');
      await fetchSummary();
    } catch {
      setError('Could not establish admin session.');
    } finally {
      setSigningIn(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const maxDailyVal = useMemo(() => {
    if (!summary?.dailyTrend?.length) return 1;
    let m = 1;
    for (const d of summary.dailyTrend) {
      if (chartMetric === 'visitors') m = Math.max(m, d.visitors);
      else if (chartMetric === 'created') m = Math.max(m, d.created);
      else if (chartMetric === 'shared') m = Math.max(m, d.shared);
      else m = Math.max(m, d.visitors, d.created, d.shared);
    }
    return m;
  }, [summary, chartMetric]);

  const totalDevices = useMemo(() => {
    if (!summary) return 0;
    return summary.devices.mobile + summary.devices.desktop + summary.devices.tablet;
  }, [summary]);

  // SVG Donut Arc helper
  const donutSegments = useMemo(() => {
    const r = 40;
    const c = 2 * Math.PI * r;
    const mobile = summary?.devices.mobile || 0;
    const desktop = summary?.devices.desktop || 0;
    const tablet = summary?.devices.tablet || 0;
    const total = Math.max(1, mobile + desktop + tablet);
    const mobileLen = (mobile / total) * c;
    const desktopLen = (desktop / total) * c;
    const tabletLen = (tablet / total) * c;
    return { r, c, mobileLen, desktopLen, tabletLen, mobile, desktop, tablet, total };
  }, [summary]);

  const funnel = useMemo(() => {
    const visits = summary?.visitors.last30d || 0;
    const created = summary?.cards.created30d || 0;
    const shared = summary?.sharing.totalShared || 0;
    const opened = summary?.sharing.totalOpens || 0;
    const base = Math.max(1, visits, created, opened);
    return [
      { label: 'People Visited (30d)', value: visits, color: 'bg-indigo-600', pct: Math.round((visits / base) * 100) },
      { label: 'Cards Created (30d)', value: created, color: 'bg-emerald-600', pct: Math.round((created / base) * 100) },
      { label: 'Cards Sent / Shared', value: shared, color: 'bg-amber-500', pct: Math.round((shared / base) * 100) },
      { label: 'Cards Opened (Total)', value: opened, color: 'bg-rose-500', pct: Math.round((opened / base) * 100) },
    ];
  }, [summary]);

  const conversionRate = useMemo(() => {
    const visits = summary?.visitors.last30d || 0;
    const created = summary?.cards.created30d || 0;
    if (visits === 0) return '0%';
    return `${Math.min(100, Math.round((created / visits) * 1000) / 10)}%`;
  }, [summary]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-stone-900 flex items-center gap-2">
              <BarChart3 size={22} className="text-amber-600" />
              <span>Live Visitor &amp; Card Analytics</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Real Database Numbers</span>
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Tracks anonymized visits, cards created, shares sent, and card opens — zero personal names, messages, or cookies stored.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchSummary}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>{loading ? 'Refreshing...' : 'Refresh Live Data'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
          {error}
        </div>
      )}

      {authRequired && (
        <form
          onSubmit={handleSessionUnlock}
          className="bg-white border border-amber-200 rounded-3xl p-6 shadow-sm space-y-4 max-w-md"
        >
          <div>
            <h3 className="text-sm font-serif font-bold text-stone-900">
              Admin Session Required for Live Analytics
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Sign in with your server admin credentials to unlock private aggregate metrics.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={sessionUser}
              onChange={(e) => setSessionUser(e.target.value)}
              placeholder="Username"
              required
              className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
            />
            <input
              type="password"
              value={sessionPass}
              onChange={(e) => setSessionPass(e.target.value)}
              placeholder="Password"
              required
              className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
            />
          </div>
          <button
            type="submit"
            disabled={signingIn}
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {signingIn ? 'Verifying...' : 'Unlock Analytics'}
          </button>
        </form>
      )}

      {/* Top 6 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {[
          {
            label: 'Visits (30d)',
            value: summary?.visitors.last30d ?? '—',
            sub: `${summary?.visitors.last24h ?? 0} today • ${summary?.visitors.last7d ?? 0} 7d`,
            icon: Users,
            tone: 'bg-indigo-50 text-indigo-700',
          },
          {
            label: 'Cards Created',
            value: summary?.cards.totalCards ?? '—',
            sub: `${summary?.cards.created24h ?? 0} today • ${summary?.cards.created7d ?? 0} 7d`,
            icon: Sparkles,
            tone: 'bg-emerald-50 text-emerald-700',
          },
          {
            label: 'Cards Sent',
            value: summary?.sharing.totalShared ?? '—',
            sub: 'Copy & WhatsApp shares',
            icon: Send,
            tone: 'bg-amber-50 text-amber-700',
          },
          {
            label: 'Cards Opened',
            value: summary?.sharing.totalOpens ?? '—',
            sub: 'Total recipient opens',
            icon: Eye,
            tone: 'bg-rose-50 text-rose-700',
          },
          {
            label: 'Hand Written',
            value: summary?.cards.handwrittenCards ?? '—',
            sub: 'Personal note cards',
            icon: PenTool,
            tone: 'bg-stone-100 text-stone-700',
          },
          {
            label: 'Visit → Create',
            value: conversionRate,
            sub: 'Last 30 days ratio',
            icon: BarChart3,
            tone: 'bg-teal-50 text-teal-700',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  {kpi.label}
                </span>
                <span className={`p-1.5 rounded-lg ${kpi.tone}`}>
                  <Icon size={14} />
                </span>
              </div>
              <div className="text-2xl font-serif font-bold text-stone-900">{kpi.value}</div>
              <div className="text-[10px] text-stone-400">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* 14-Day Activity Graph + Conversion Funnel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* 14-Day Multi-Series Bar Graph */}
        <div className="xl:col-span-2 bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-serif font-bold text-stone-900">
                14-Day Activity Graph
              </h3>
              <p className="text-[11px] text-stone-500">
                {hoveredDay
                  ? `${hoveredDay.date}: ${hoveredDay.visitors} visits • ${hoveredDay.created} created • ${hoveredDay.shared} sent`
                  : 'Hover or tap any day bar to inspect exact counts.'}
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-stone-100 p-1 text-[10px] font-bold">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'visitors', label: 'Visits' },
                  { id: 'created', label: 'Created' },
                  { id: 'shared', label: 'Sent' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setChartMetric(opt.id)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer transition ${
                    chartMetric === opt.id
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end gap-1.5 sm:gap-2 h-52 pt-4 pb-1 border-b border-stone-200">
            {(summary?.dailyTrend || []).map((day) => {
              const visH = Math.round((day.visitors / maxDailyVal) * 100);
              const creH = Math.round((day.created / maxDailyVal) * 100);
              const shaH = Math.round((day.shared / maxDailyVal) * 100);
              const isHover = hoveredDay?.date === day.date;
              return (
                <div
                  key={day.date}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onClick={() => setHoveredDay(day)}
                  className={`flex-1 h-full flex items-end justify-center gap-0.5 rounded-t-lg px-0.5 transition cursor-pointer ${
                    isHover ? 'bg-amber-50' : ''
                  }`}
                >
                  {(chartMetric === 'all' || chartMetric === 'visitors') && (
                    <div
                      className="flex-1 max-w-[10px] rounded-t-sm bg-indigo-500 transition-all"
                      style={{ height: `${day.visitors > 0 ? Math.max(6, visH) : 2}%` }}
                      title={`${day.date} visits: ${day.visitors}`}
                    />
                  )}
                  {(chartMetric === 'all' || chartMetric === 'created') && (
                    <div
                      className="flex-1 max-w-[10px] rounded-t-sm bg-emerald-500 transition-all"
                      style={{ height: `${day.created > 0 ? Math.max(6, creH) : 2}%` }}
                      title={`${day.date} created: ${day.created}`}
                    />
                  )}
                  {(chartMetric === 'all' || chartMetric === 'shared') && (
                    <div
                      className="flex-1 max-w-[10px] rounded-t-sm bg-amber-500 transition-all"
                      style={{ height: `${day.shared > 0 ? Math.max(6, shaH) : 2}%` }}
                      title={`${day.date} sent: ${day.shared}`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono">
            <span>{summary?.dailyTrend[0]?.date.slice(5) || ''}</span>
            <div className="flex items-center gap-4 font-sans font-semibold text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-indigo-500" /> Visits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" /> Created
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" /> Sent
              </span>
            </div>
            <span>Today</span>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-serif font-bold text-stone-900">
              Visitor-to-Card Funnel
            </h3>
            <p className="text-[11px] text-stone-500">
              How visitors turn into created, sent, and opened cards.
            </p>
          </div>
          <div className="space-y-4 pt-2">
            {funnel.map((step) => (
              <div key={step.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-700">{step.label}</span>
                  <span className="font-mono font-bold text-stone-900">{step.value}</span>
                </div>
                <div className="h-3 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${step.color} transition-all duration-500`}
                    style={{ width: `${step.value > 0 ? Math.max(5, step.pct) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {summary?.sharing.channels && summary.sharing.channels.length > 0 && (
            <div className="pt-3 border-t border-stone-100 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                Share Channels
              </div>
              <div className="flex flex-wrap gap-1.5">
                {summary.sharing.channels.map((ch) => (
                  <span
                    key={ch.label}
                    className="px-2.5 py-1 rounded-full bg-stone-100 text-[11px] font-medium text-stone-700 capitalize"
                  >
                    {ch.label}: <span className="font-mono font-bold">{ch.count}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Types + Top Occasions + Device Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card Types */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-serif font-bold text-stone-900">Cards by Type</h3>
          {summary?.cards.byType.length ? (
            summary.cards.byType.map((item) => {
              const pct = Math.max(
                4,
                Math.round((item.count / Math.max(1, summary.cards.totalCards)) * 100)
              );
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="capitalize text-stone-700 font-medium">
                      {item.label.replace(/_/g, ' ')}
                    </span>
                    <span className="font-mono text-stone-500">
                      {item.count} ({Math.round((item.count / Math.max(1, summary.cards.totalCards)) * 100)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-600" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-xs text-stone-400">No card data yet.</p>
          )}
        </div>

        {/* Top Occasions */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-serif font-bold text-stone-900">Top Occasions</h3>
          {summary?.cards.byOccasion.length ? (
            summary.cards.byOccasion.slice(0, 6).map((item) => {
              const pct = Math.max(
                4,
                Math.round((item.count / Math.max(1, summary.cards.totalCards)) * 100)
              );
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="capitalize text-stone-700 font-medium">
                      {item.label.replace(/[-_]/g, ' ')}
                    </span>
                    <span className="font-mono text-stone-500">{item.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div className="h-full rounded-full bg-amber-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-xs text-stone-400">No occasion data yet.</p>
          )}
        </div>

        {/* Device Breakdown SVG Donut */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-serif font-bold text-stone-900">Visitor Devices (30d)</h3>
          <div className="flex items-center gap-5">
            <svg viewBox="0 0 100 100" className="w-28 h-28 shrink-0 -rotate-90">
              <circle cx="50" cy="50" r={donutSegments.r} fill="none" stroke="#f5f5f4" strokeWidth="14" />
              {totalDevices > 0 && (
                <>
                  <circle
                    cx="50"
                    cy="50"
                    r={donutSegments.r}
                    fill="none"
                    stroke="#4f46e5"
                    strokeWidth="14"
                    strokeDasharray={`${donutSegments.mobileLen} ${donutSegments.c}`}
                    strokeDashoffset={0}
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={donutSegments.r}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="14"
                    strokeDasharray={`${donutSegments.desktopLen} ${donutSegments.c}`}
                    strokeDashoffset={-donutSegments.mobileLen}
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={donutSegments.r}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="14"
                    strokeDasharray={`${donutSegments.tabletLen} ${donutSegments.c}`}
                    strokeDashoffset={-(donutSegments.mobileLen + donutSegments.desktopLen)}
                  />
                </>
              )}
            </svg>
            <div className="space-y-2 text-xs flex-1">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-stone-700">
                  <Smartphone size={13} className="text-indigo-600" /> Mobile
                </span>
                <span className="font-mono font-bold text-stone-900">{donutSegments.mobile}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-stone-700">
                  <Monitor size={13} className="text-emerald-600" /> Desktop
                </span>
                <span className="font-mono font-bold text-stone-900">{donutSegments.desktop}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-stone-700">
                  <Tablet size={13} className="text-amber-600" /> Tablet
                </span>
                <span className="font-mono font-bold text-stone-900">{donutSegments.tablet}</span>
              </div>
              {totalDevices === 0 && (
                <div className="text-[10px] text-stone-400">
                  Visitor tracking begins collecting once deployed live.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Top Pages & Referrers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-serif font-bold text-stone-900">Top Visited Pages (30d)</h3>
          {summary?.topPages.length ? (
            <div className="divide-y divide-stone-100 text-xs">
              {summary.topPages.map((p) => (
                <div key={p.label} className="py-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-stone-700 truncate">{p.label}</span>
                  <span className="font-mono font-bold text-stone-900 shrink-0">{p.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-400">
              Page views will populate automatically as visitors browse the live site.
            </p>
          )}
        </div>

        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-serif font-bold text-stone-900">Traffic Sources (30d)</h3>
          {summary?.referrers.length ? (
            <div className="divide-y divide-stone-100 text-xs">
              {summary.referrers.map((r) => (
                <div key={r.label} className="py-2 flex items-center justify-between gap-2">
                  <span className="text-stone-700 truncate">{r.label}</span>
                  <span className="font-mono font-bold text-stone-900 shrink-0">{r.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-400">
              Referrer domains (Google, WhatsApp, Direct, etc.) will appear as visits arrive.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
