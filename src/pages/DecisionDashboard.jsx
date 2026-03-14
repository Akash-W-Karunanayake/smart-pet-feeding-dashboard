import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BrainCircuit, TrendingUp, TrendingDown, Minus, AlertTriangle,
  CheckCircle, ArrowRight, ThumbsDown, Clock, FileText, Bell,
  ChevronDown, ChevronUp, Sparkles, Eye
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { generateMLClassification, generateRecommendations, PET_PROFILE } from '../data/simulatedData';

// ── Classification Badge ──────────────────────────────────
function ClassificationBadge({ label, confidence }) {
  const config = {
    'Normal': { color: '#10B981', bg: '#ECFDF5', icon: CheckCircle, text: 'text-emerald-700' },
    'Reduced Appetite': { color: '#F59E0B', bg: '#FFFBEB', icon: AlertTriangle, text: 'text-amber-700' },
    'Overeating': { color: '#F59E0B', bg: '#FFFBEB', icon: TrendingUp, text: 'text-amber-700' },
    'Irregular Pattern': { color: '#EF4444', bg: '#FEF2F2', icon: AlertTriangle, text: 'text-red-700' },
  };
  const c = config[label] || config['Normal'];
  const Icon = c.icon;

  return (
    <div
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-lg"
      style={{ backgroundColor: c.bg, color: c.color }}
    >
      <Icon size={22} />
      <span>{label}</span>
    </div>
  );
}

// ── Confidence Meter ──────────────────────────────────────
function ConfidenceMeter({ value }) {
  let zone, color, bg;
  if (value >= 75) { zone = 'High'; color = '#10B981'; bg = '#ECFDF5'; }
  else if (value >= 50) { zone = 'Moderate'; color = '#F59E0B'; bg = '#FFFBEB'; }
  else { zone = 'Low'; color = '#EF4444'; bg = '#FEF2F2'; }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-500">Model Confidence</span>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold" style={{ color }}>{value}%</span>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: bg, color }}
          >
            {zone}
          </span>
        </div>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, #EF4444 0%, #F59E0B 50%, #10B981 100%)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-400">Low</span>
        <span className="text-xs text-gray-400">Moderate</span>
        <span className="text-xs text-gray-400">High</span>
      </div>
    </div>
  );
}

// ── Recommendation Card ───────────────────────────────────
function RecommendationCard({ rec, onApply, onDismiss, onDisagree }) {
  const [dismissed, setDismissed] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const borderColor = {
    green: 'border-l-emerald-400',
    amber: 'border-l-amber-400',
    red: 'border-l-red-400',
  }[rec.severity] || 'border-l-emerald-400';

  const severityIcon = {
    green: <Sparkles size={16} className="text-emerald-500" />,
    amber: <Eye size={16} className="text-amber-500" />,
    red: <AlertTriangle size={16} className="text-red-500" />,
  }[rec.severity];

  if (dismissed) {
    return (
      <div className="card !p-3 opacity-50 border-l-4 border-l-gray-300">
        <p className="text-xs text-gray-400">Dismissed</p>
      </div>
    );
  }

  return (
    <div className={`card border-l-4 ${borderColor}`}>
      <div className="flex items-start gap-3">
        {severityIcon}
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-gray-800">{rec.title}</h4>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{rec.body}</p>

          {feedbackGiven ? (
            <p className="text-xs text-indigo-500 mt-3 font-medium">
              Thanks — we'll adjust future recommendations based on your feedback.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 mt-3">
              {rec.action && rec.actionData && (
                <button
                  onClick={() => onApply(rec)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-all"
                >
                  {rec.action} <ArrowRight size={12} />
                </button>
              )}
              <button
                onClick={() => { setDismissed(true); onDismiss(rec); }}
                className="text-xs text-gray-400 hover:text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-all"
              >
                Dismiss
              </button>
              <button
                onClick={() => { setFeedbackGiven(true); onDisagree(rec); }}
                className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-amber-600 px-3 py-1.5 rounded-lg hover:bg-amber-50 transition-all"
              >
                <ThumbsDown size={10} /> Doesn't seem right
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Decision Support Dashboard ───────────────────────
export default function DecisionDashboard({ schedule, setSchedule, addToast }) {
  const navigate = useNavigate();
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const classification = useMemo(() => generateMLClassification(), []);
  const recommendations = useMemo(() => generateRecommendations(), []);

  // Trend assessment
  const trendDirection = classification.label === 'Normal' ? 'stable' : classification.label === 'Overeating' ? 'up' : 'down';
  const TrendIcon = trendDirection === 'up' ? TrendingUp : trendDirection === 'down' ? TrendingDown : Minus;
  const trendColor = trendDirection === 'stable' ? '#10B981' : trendDirection === 'up' ? '#F59E0B' : '#EF4444';
  const trendLabel = trendDirection === 'stable' ? 'Stable' : trendDirection === 'up' ? 'Increasing' : 'Declining';

  // Insight summary text
  const summaryText = classification.label === 'Normal'
    ? `${PET_PROFILE.name}'s feeding behavior is Normal (${classification.confidence}% confidence). Breakfast and dinner consumption are consistent with the 7-day average. Lunch leftovers increased slightly this week. No immediate action needed — consider monitoring lunch portions.`
    : classification.label === 'Reduced Appetite'
    ? `${PET_PROFILE.name} has shown Reduced Appetite over the past 3 days (${classification.confidence}% confidence). Consumption dropped ${Math.round(15 + Math.random() * 10)}% below the 7-day baseline. This may be related to the recent temperature increase. Monitor for 2 more days, then consider consulting your vet.`
    : classification.label === 'Overeating'
    ? `${PET_PROFILE.name} appears to be Overeating (${classification.confidence}% confidence). Average consumption is ${Math.round(10 + Math.random() * 15)}% above target across all meals this week. Consider reducing portion sizes gradually.`
    : `${PET_PROFILE.name}'s feeding shows an Irregular Pattern (${classification.confidence}% confidence). Meal times and consumption amounts vary significantly from day to day. Review the schedule consistency and environmental factors.`;

  // Feature chart data
  const featureChartData = classification.features.map(f => ({
    name: f.name,
    value: Math.round(f.value * 100),
    description: f.description,
  }));

  const featureColors = ['#6366F1', '#818CF8', '#A5B4FC', '#C7D2FE', '#E0E7FF'];

  // Handle apply recommendation
  const handleApply = (rec) => {
    if (rec.actionData) {
      // Pre-fill the schedule change
      setSchedule(prev => ({
        ...prev,
        meals: prev.meals.map(m =>
          m.name.toLowerCase() === rec.actionData.meal
            ? { ...m, portion: rec.actionData.to }
            : m
        ),
      }));
      addToast(`${rec.actionData.meal.charAt(0).toUpperCase() + rec.actionData.meal.slice(1)} portion updated: ${rec.actionData.from}g → ${rec.actionData.to}g`);
      navigate('/schedule');
    }
  };

  // Past assessments for history
  const pastAssessments = [
    { date: 'Today', label: 'Normal', confidence: classification.confidence },
    { date: 'Yesterday', label: 'Normal', confidence: 89 },
    { date: '2 days ago', label: 'Reduced Appetite', confidence: 62 },
    { date: '3 days ago', label: 'Normal', confidence: 91 },
    { date: '4 days ago', label: 'Normal', confidence: 85 },
    { date: '5 days ago', label: 'Normal', confidence: 88 },
    { date: '6 days ago', label: 'Normal', confidence: 92 },
  ];

  const hasAnomaly = classification.label !== 'Normal';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Anomaly Warning Banner */}
      {hasAnomaly && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 animate-slide-up">
          <div className="flex items-start gap-3">
            <AlertTriangle size={22} className="text-amber-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-amber-800">
                {classification.label === 'Reduced Appetite' ? 'Consumption Drop Detected' :
                 classification.label === 'Overeating' ? 'Elevated Consumption Detected' :
                 'Irregular Feeding Pattern Detected'}
              </h3>
              <p className="text-sm text-amber-700 mt-1 leading-relaxed">
                {classification.label === 'Reduced Appetite'
                  ? `${PET_PROFILE.name} ate 25% less than the 7-day average over the past 2 days. This may be due to the recent temperature increase (28°C → 32°C). Similar patterns occurred 3 times in the past 60 days and resolved naturally.`
                  : classification.label === 'Overeating'
                  ? `${PET_PROFILE.name}'s consumption has been consistently above target this week. Check for environmental stressors or activity level changes.`
                  : `${PET_PROFILE.name}'s feeding times and amounts have been inconsistent. This could indicate schedule disruption or behavioral changes.`}
              </p>
              <p className="text-sm font-medium text-amber-800 mt-2">
                Suggested: {classification.label === 'Reduced Appetite'
                  ? 'Monitor for 2 more days. If consumption stays low, consult your vet.'
                  : 'Review portion sizes and schedule consistency.'}
              </p>
              <div className="flex gap-2 mt-3">
                <button className="text-xs font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-all">
                  Mark as Reviewed
                </button>
                <button className="text-xs font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1">
                  <Bell size={12} /> Set Reminder
                </button>
                <button className="text-xs font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1">
                  <FileText size={12} /> Export for Vet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Insight Summary Card */}
      <div className="card bg-gradient-to-br from-white to-indigo-50/30 border-indigo-100">
        <div className="flex items-center gap-2 mb-3">
          <BrainCircuit size={18} className="text-indigo-500" />
          <h3 className="text-sm font-semibold text-indigo-700">Intelligent Insight Summary</h3>
          <span className="ml-auto text-xs text-gray-400 flex items-center gap-1">
            <Clock size={10} /> Last assessed: 5 min ago
          </span>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">{summaryText}</p>
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="text-xs text-indigo-500 hover:text-indigo-700 font-medium flex items-center gap-1"
          >
            View Details {showExplanation ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-xs text-gray-400 hover:text-gray-600 font-medium"
          >
            View History
          </button>
        </div>
      </div>

      {/* Classification + Confidence + Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Classification + Confidence */}
        <div className="lg:col-span-2 space-y-4">
          {/* Classification */}
          <div className="card text-center">
            <h3 className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wider">Behavior Classification</h3>
            <ClassificationBadge label={classification.label} confidence={classification.confidence} />
            <div className="mt-4">
              <ConfidenceMeter value={classification.confidence} />
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <TrendIcon size={18} style={{ color: trendColor }} />
              <span className="text-sm font-medium" style={{ color: trendColor }}>{trendLabel}</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Past accuracy: 89% based on user feedback</p>
          </div>

          {/* Feature Contribution Chart */}
          {showExplanation && (
            <div className="card animate-slide-up">
              <h3 className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wider">Why This Classification?</h3>
              <p className="text-xs text-gray-500 mb-4">Top factors contributing to the ML assessment:</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart layout="vertical" data={featureChartData} margin={{ left: 10 }}>
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#9CA3AF' }} domain={[0, 100]} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} width={110} />
                  <Tooltip
                    content={({ active, payload }) =>
                      active && payload?.length ? (
                        <div className="bg-white border rounded-lg shadow p-2 text-xs">
                          <p className="font-semibold">{payload[0].payload.name}</p>
                          <p className="text-gray-500">{payload[0].payload.description}</p>
                          <p className="text-indigo-600 font-medium">Impact: {payload[0].value}%</p>
                        </div>
                      ) : null
                    }
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {featureChartData.map((_, i) => (
                      <Cell key={i} fill={featureColors[i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Assessment History */}
          {showHistory && (
            <div className="card animate-slide-up">
              <h3 className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wider">Past 7 Days</h3>
              <div className="space-y-2">
                {pastAssessments.map((a, i) => {
                  const labelColor = a.label === 'Normal' ? 'text-emerald-600 bg-emerald-50' :
                    a.label === 'Reduced Appetite' ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50';
                  return (
                    <div key={i} className="flex items-center justify-between py-1.5">
                      <span className="text-xs text-gray-500 w-20">{a.date}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${labelColor}`}>
                        {a.label}
                      </span>
                      <span className="text-xs text-gray-400 w-16 text-right">{a.confidence}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Recommendation Cards */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Recommendations</h3>
          {recommendations.map(rec => (
            <RecommendationCard
              key={rec.id}
              rec={rec}
              onApply={handleApply}
              onDismiss={(r) => addToast(`"${r.title}" dismissed`)}
              onDisagree={(r) => addToast(`Feedback recorded for "${r.title}"`, 'warning')}
            />
          ))}

          {/* Additional Info Cards */}
          <div className="card bg-blue-50/50 border-blue-100">
            <div className="flex items-start gap-3">
              <BrainCircuit size={16} className="text-indigo-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-indigo-700">How This Works</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  The ML model analyzes {PET_PROFILE.name}'s feeding patterns across 5 key factors:
                  eating consistency, portion consumption, activity patterns, weight trends, and
                  environmental conditions. Classifications refresh every 5 minutes with the latest data.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => navigate('/analytics')}
                className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all text-xs font-medium text-gray-700"
              >
                <TrendingUp size={14} className="text-indigo-400" />
                View Analytics
              </button>
              <button
                onClick={() => navigate('/schedule')}
                className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all text-xs font-medium text-gray-700"
              >
                <ArrowRight size={14} className="text-indigo-400" />
                Adjust Schedule
              </button>
              <button className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all text-xs font-medium text-gray-700">
                <FileText size={14} className="text-indigo-400" />
                Export Vet Report
              </button>
              <button
                onClick={() => navigate('/monitoring')}
                className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all text-xs font-medium text-gray-700"
              >
                <Eye size={14} className="text-indigo-400" />
                Live Monitor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
