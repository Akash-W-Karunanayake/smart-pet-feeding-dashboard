import { useState, useMemo } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Filter, TrendingUp, TrendingDown, Minus, Download, ChevronDown } from 'lucide-react';

// ── Custom Tooltip ────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-medium">
          {p.name}: {typeof p.value === 'number' ? p.value.toFixed(1) : p.value}{p.unit || 'g'}
        </p>
      ))}
    </div>
  );
}

// ── Heatmap Cell ──────────────────────────────────────────
function HeatmapCell({ value, maxValue }) {
  const intensity = Math.min(1, value / maxValue);
  const bg = value === 0
    ? '#F8FAFC'
    : `rgba(99, 102, 241, ${0.1 + intensity * 0.8})`;
  const textColor = intensity > 0.5 ? 'white' : '#64748B';

  return (
    <div
      className="w-full aspect-square rounded-sm flex items-center justify-center text-xs font-medium transition-all duration-200 hover:scale-110 hover:shadow-md cursor-pointer"
      style={{ backgroundColor: bg, color: textColor, fontSize: '9px' }}
      title={`${value}g`}
    >
      {value > 0 ? value : ''}
    </div>
  );
}

// ── Main Analytics Dashboard ──────────────────────────────
export default function AnalyticsDashboard({ feedingHistory, heatmapData }) {
  const [timeRange, setTimeRange] = useState(30);
  const [mealFilter, setMealFilter] = useState('all');
  const [metric, setMetric] = useState('consumed');

  // Filter and aggregate data
  const filteredData = useMemo(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - timeRange);
    const cutoffStr = cutoff.toISOString().split('T')[0];

    return feedingHistory.filter(d => {
      const dateMatch = d.date >= cutoffStr;
      const mealMatch = mealFilter === 'all' || d.meal === mealFilter;
      return dateMatch && mealMatch;
    });
  }, [feedingHistory, timeRange, mealFilter]);

  // Daily aggregated data for line chart
  const dailyData = useMemo(() => {
    const byDate = {};
    filteredData.forEach(d => {
      if (!byDate[d.date]) byDate[d.date] = { date: d.date, consumed: 0, dispensed: 0, leftover: 0, count: 0 };
      byDate[d.date].consumed += d.consumed;
      byDate[d.date].dispensed += d.dispensed;
      byDate[d.date].leftover += d.leftover;
      byDate[d.date].count++;
    });

    const sorted = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));

    // Calculate 7-day moving average
    sorted.forEach((d, i) => {
      const window = sorted.slice(Math.max(0, i - 6), i + 1);
      d.movingAvg = Math.round(window.reduce((s, w) => s + w.consumed, 0) / window.length);
      d.shortDate = d.date.slice(5); // MM-DD
    });

    return sorted;
  }, [filteredData]);

  // Weekly comparison data
  const weeklyComparison = useMemo(() => {
    const now = new Date();
    const thisWeekStart = new Date(now);
    thisWeekStart.setDate(now.getDate() - 6);
    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    const thisWeekStr = thisWeekStart.toISOString().split('T')[0];
    const lastWeekStr = lastWeekStart.toISOString().split('T')[0];

    const meals = ['breakfast', 'lunch', 'dinner'];
    return meals.map(meal => {
      const thisWeek = feedingHistory
        .filter(d => d.date >= thisWeekStr && d.meal === meal)
        .reduce((s, d) => s + d.consumed, 0);
      const lastWeek = feedingHistory
        .filter(d => d.date >= lastWeekStr && d.date < thisWeekStr && d.meal === meal)
        .reduce((s, d) => s + d.consumed, 0);

      const thisCount = feedingHistory.filter(d => d.date >= thisWeekStr && d.meal === meal).length || 1;
      const lastCount = feedingHistory.filter(d => d.date >= lastWeekStr && d.date < thisWeekStr && d.meal === meal).length || 1;

      return {
        meal: meal.charAt(0).toUpperCase() + meal.slice(1),
        thisWeek: Math.round(thisWeek / thisCount),
        lastWeek: Math.round(lastWeek / lastCount),
      };
    });
  }, [feedingHistory]);

  // Summary stats
  const stats = useMemo(() => {
    if (dailyData.length === 0) return { avg: 0, trend: 'stable', change: 0 };
    const total = dailyData.reduce((s, d) => s + d.consumed, 0);
    const avg = Math.round(total / dailyData.length);

    const recent = dailyData.slice(-7);
    const earlier = dailyData.slice(-14, -7);
    const recentAvg = recent.reduce((s, d) => s + d.consumed, 0) / (recent.length || 1);
    const earlierAvg = earlier.reduce((s, d) => s + d.consumed, 0) / (earlier.length || 1);
    const change = earlierAvg > 0 ? Math.round(((recentAvg - earlierAvg) / earlierAvg) * 100) : 0;
    const trend = change > 3 ? 'up' : change < -3 ? 'down' : 'stable';

    return { avg, trend, change: Math.abs(change) };
  }, [dailyData]);

  const TrendIcon = stats.trend === 'up' ? TrendingUp : stats.trend === 'down' ? TrendingDown : Minus;
  const trendColor = stats.trend === 'up' ? 'text-emerald-600' : stats.trend === 'down' ? 'text-red-600' : 'text-gray-500';

  // Heatmap max value
  const heatmapMax = Math.max(...heatmapData.map(d => d.value), 1);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filter Bar */}
      <div className="card !p-4 sticky top-0 z-10">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <Filter size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Filters</span>
          </div>

          {/* Time Range */}
          <div className="flex gap-1">
            {[7, 14, 30, 90].map(d => (
              <button
                key={d}
                onClick={() => setTimeRange(d)}
                className={`filter-chip ${timeRange === d ? 'filter-chip-active' : 'filter-chip-inactive'}`}
              >
                {d}d
              </button>
            ))}
          </div>

          {/* Meal Filter */}
          <div className="flex gap-1">
            {[
              { key: 'all', label: 'All Meals' },
              { key: 'breakfast', label: 'Breakfast' },
              { key: 'lunch', label: 'Lunch' },
              { key: 'dinner', label: 'Dinner' },
            ].map(m => (
              <button
                key={m.key}
                onClick={() => setMealFilter(m.key)}
                className={`filter-chip ${mealFilter === m.key ? 'filter-chip-active' : 'filter-chip-inactive'}`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <span className="ml-auto text-xs text-gray-400">
            Showing: {timeRange} days, {mealFilter === 'all' ? 'all meals' : mealFilter}
          </span>
        </div>
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center">
            <span className="text-xl font-bold text-indigo-600">{stats.avg}</span>
          </div>
          <div>
            <p className="text-xs text-gray-500">Avg Daily Intake</p>
            <p className="text-sm font-semibold text-gray-800">{stats.avg}g / day</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            stats.trend === 'up' ? 'bg-emerald-50' : stats.trend === 'down' ? 'bg-red-50' : 'bg-gray-50'
          }`}>
            <TrendIcon size={24} className={trendColor} />
          </div>
          <div>
            <p className="text-xs text-gray-500">7-Day Trend</p>
            <p className={`text-sm font-semibold ${trendColor}`}>
              {stats.trend === 'up' ? 'Increasing' : stats.trend === 'down' ? 'Decreasing' : 'Stable'} ({stats.change}%)
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center">
            <span className="text-lg">🐕</span>
          </div>
          <div>
            <p className="text-xs text-gray-500">Data Points</p>
            <p className="text-sm font-semibold text-gray-800">{filteredData.length} meals tracked</p>
          </div>
        </div>
      </div>

      {/* Daily Intake Trend Line Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-gray-700">Daily Consumption Trend</h3>
          <Download size={14} className="text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Rocky's consumption has been{' '}
          <span className={`font-semibold ${trendColor}`}>
            {stats.trend === 'stable' ? 'stable' : stats.trend === 'up' ? 'increasing' : 'decreasing'}
          </span>
          {' '}this period — averaging <span className="font-semibold text-indigo-600">{stats.avg}g</span> per day
          {mealFilter !== 'all' ? ` (${mealFilter} only)` : ''}.
        </p>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="shortDate" tick={{ fontSize: 10, fill: '#9CA3AF' }} interval={Math.max(1, Math.floor(dailyData.length / 12))} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Line
              type="monotone"
              dataKey="consumed"
              name="Consumed"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ r: 2, fill: '#6366F1' }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="movingAvg"
              name="7-Day Avg"
              stroke="#14B8A6"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Leftover Area Chart + Weekly Comparison (side by side on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leftover Area Chart */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Leftover Food Trend</h3>
          <p className="text-xs text-gray-500 mb-4">
            Tracks uneaten food — larger areas indicate more waste. Consider adjusting portions.
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="shortDate" tick={{ fontSize: 10, fill: '#9CA3AF' }} interval={Math.max(1, Math.floor(dailyData.length / 8))} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="leftover"
                name="Leftover"
                stroke="#F97316"
                fill="#F9731620"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Comparison Bar Chart */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Weekly Comparison</h3>
          <p className="text-xs text-gray-500 mb-4">
            Average per-meal intake: this week vs. last week.
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyComparison} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="meal" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="thisWeek" name="This Week" fill="#6366F1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lastWeek" name="Last Week" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Feeding Time Heatmap */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-1">Feeding Time Pattern</h3>
        <p className="text-xs text-gray-500 mb-4">
          Shows when Rocky eats the most. Darker squares indicate higher consumption at that time.
        </p>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Hour labels */}
            <div className="flex mb-1 ml-10">
              {hours.map(h => (
                <div key={h} className="flex-1 text-center text-xs text-gray-400" style={{ fontSize: '8px' }}>
                  {h % 3 === 0 ? `${h}:00` : ''}
                </div>
              ))}
            </div>
            {/* Heatmap rows */}
            {days.map(day => (
              <div key={day} className="flex items-center gap-1 mb-1">
                <span className="w-9 text-xs text-gray-500 font-medium text-right pr-1">{day}</span>
                <div className="flex-1 grid grid-cols-24 gap-0.5" style={{ gridTemplateColumns: 'repeat(24, 1fr)' }}>
                  {hours.map(h => {
                    const cell = heatmapData.find(d => d.day === day && d.hour === h);
                    return <HeatmapCell key={h} value={cell?.value || 0} maxValue={heatmapMax} />;
                  })}
                </div>
              </div>
            ))}
            {/* Legend */}
            <div className="flex items-center justify-end gap-2 mt-3">
              <span className="text-xs text-gray-400">Less</span>
              {[0.1, 0.3, 0.5, 0.7, 0.9].map(i => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: `rgba(99, 102, 241, ${i})` }}
                />
              ))}
              <span className="text-xs text-gray-400">More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
