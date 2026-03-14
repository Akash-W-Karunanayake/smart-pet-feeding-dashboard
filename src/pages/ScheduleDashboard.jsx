import { useState } from 'react';
import {
  Clock, Plus, Minus, Power, AlertTriangle, Check, X, Utensils, Settings, History
} from 'lucide-react';
import { PET_PROFILE } from '../data/simulatedData';

// ── Portion Ring Indicator ────────────────────────────────
function PortionRing({ current, max = 200, size = 100 }) {
  const percentage = current / max;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percentage);

  const color = current > max * 0.8 ? '#F59E0B' : '#6366F1';

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="#E5E7EB" strokeWidth="8" />
      <circle
        cx="50" cy="50" r={radius}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
        className="transition-all duration-500"
      />
      <text x="50" y="46" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1E293B">
        {current}
      </text>
      <text x="50" y="62" textAnchor="middle" fontSize="10" fill="#9CA3AF">
        grams
      </text>
    </svg>
  );
}

// ── Confirmation Dialog ───────────────────────────────────
function ConfirmDialog({ title, message, onConfirm, onCancel, confirmLabel = 'Confirm', severity = 'normal' }) {
  const btnColor = severity === 'warning' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-500 hover:bg-indigo-600';

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up">
        <div className="flex items-center gap-3 mb-4">
          {severity === 'warning' && <AlertTriangle size={24} className="text-amber-500" />}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-sm text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-secondary">Cancel</button>
          <button onClick={onConfirm} className={`${btnColor} text-white font-semibold px-5 py-2.5 rounded-lg transition-all active:scale-95`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Schedule Timeline ─────────────────────────────────────
function ScheduleTimeline({ meals, onEdit, disabled }) {
  const hours = Array.from({ length: 18 }, (_, i) => i + 5); // 5 AM to 10 PM

  return (
    <div className={`relative ${disabled ? 'opacity-40 pointer-events-none' : ''}`}>
      {/* Hour markers */}
      <div className="flex justify-between mb-2">
        {hours.filter((_, i) => i % 3 === 0).map(h => (
          <span key={h} className="text-xs text-gray-400">
            {h > 12 ? h - 12 : h}{h >= 12 ? 'PM' : 'AM'}
          </span>
        ))}
      </div>

      {/* Timeline bar */}
      <div className="relative h-12 bg-gray-100 rounded-xl overflow-visible">
        {/* Hour grid lines */}
        {hours.map(h => {
          const left = ((h - 5) / 17) * 100;
          return (
            <div
              key={h}
              className="absolute top-0 bottom-0 border-l border-gray-200"
              style={{ left: `${left}%` }}
            />
          );
        })}

        {/* Meal markers */}
        {meals.map(meal => {
          const [hh, mm] = meal.time.split(':').map(Number);
          const totalMins = hh * 60 + mm;
          const left = ((totalMins - 300) / (22 * 60 - 300)) * 100;

          const mealColors = {
            Breakfast: { bg: '#F97316', ring: '#FFEDD5' },
            Lunch: { bg: '#14B8A6', ring: '#CCFBF1' },
            Dinner: { bg: '#6366F1', ring: '#E0E7FF' },
          };
          const colors = mealColors[meal.name] || mealColors.Breakfast;

          return (
            <button
              key={meal.id}
              onClick={() => onEdit(meal)}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 group"
              style={{ left: `${Math.max(3, Math.min(97, left))}%` }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md transition-transform group-hover:scale-125 cursor-pointer"
                style={{ backgroundColor: colors.bg, boxShadow: `0 0 0 3px ${colors.ring}` }}
              >
                {meal.name[0]}
              </div>
              <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs font-medium text-gray-600">{meal.name}</span>
                <br />
                <span className="text-xs text-gray-400">{meal.time}</span>
              </div>
            </button>
          );
        })}
      </div>

      {disabled && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50/80 rounded-xl">
          <span className="text-sm font-medium text-gray-500">Paused — Manual Mode Active</span>
        </div>
      )}
    </div>
  );
}

// ── Main Schedule Dashboard ───────────────────────────────
export default function ScheduleDashboard({ schedule, setSchedule, addToast }) {
  const [feedNowStep, setFeedNowStep] = useState('idle'); // idle, selectPortion, confirm, dispensing, success
  const [feedPortion, setFeedPortion] = useState(100);
  const [editingMeal, setEditingMeal] = useState(null);
  const [editTime, setEditTime] = useState('');
  const [editPortion, setEditPortion] = useState(0);
  const [showModeConfirm, setShowModeConfirm] = useState(false);
  const [controlHistory, setControlHistory] = useState([
    { action: 'Schedule Updated', detail: 'Breakfast: 7:00 AM → 7:00 AM', time: '2 days ago' },
    { action: 'Manual Feed', detail: '100g dispensed', time: '3 days ago' },
    { action: 'Portion Changed', detail: 'Lunch: 120g → 100g', time: '5 days ago' },
  ]);

  const isAutomatic = schedule.mode === 'automatic';

  // Feed Now Flow
  const handleFeedNow = () => setFeedNowStep('selectPortion');
  const handleFeedConfirm = () => setFeedNowStep('confirm');
  const handleFeedExecute = () => {
    setFeedNowStep('dispensing');
    setTimeout(() => {
      setFeedNowStep('success');
      addToast(`${feedPortion}g dispensed successfully for ${PET_PROFILE.name}!`);
      setControlHistory(prev => [
        { action: 'Manual Feed', detail: `${feedPortion}g dispensed`, time: 'Just now' },
        ...prev,
      ]);
      setTimeout(() => setFeedNowStep('idle'), 2500);
    }, 2000);
  };

  // Mode switch
  const handleModeSwitch = () => {
    setSchedule(prev => ({
      ...prev,
      mode: prev.mode === 'automatic' ? 'manual' : 'automatic',
    }));
    setShowModeConfirm(false);
    addToast(`Switched to ${isAutomatic ? 'Manual' : 'Automatic'} mode`);
  };

  // Meal edit
  const handleEditMeal = (meal) => {
    setEditingMeal(meal);
    setEditTime(meal.time);
    setEditPortion(meal.portion);
  };

  const handleSaveMeal = () => {
    const oldMeal = schedule.meals.find(m => m.id === editingMeal.id);
    setSchedule(prev => ({
      ...prev,
      meals: prev.meals.map(m =>
        m.id === editingMeal.id ? { ...m, time: editTime, portion: editPortion } : m
      ),
    }));
    setEditingMeal(null);
    addToast(`${oldMeal.name} updated: ${editTime}, ${editPortion}g`);
    setControlHistory(prev => [
      { action: 'Schedule Updated', detail: `${oldMeal.name}: ${oldMeal.time} → ${editTime}, ${oldMeal.portion}g → ${editPortion}g`, time: 'Just now' },
      ...prev,
    ]);
  };

  const portionPresets = [80, 100, 120];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Row: Feed Now + Mode Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feed Now Action Card */}
        <div className="card lg:col-span-2 text-center">
          <h3 className="text-sm font-semibold text-gray-700 mb-6">Quick Action</h3>

          {feedNowStep === 'idle' && (
            <div>
              <button
                onClick={handleFeedNow}
                className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex flex-col items-center justify-center mx-auto"
              >
                <Utensils size={36} className="mb-2" />
                <span className="text-lg font-bold">Feed Now</span>
                <span className="text-xs text-indigo-200 mt-1">Tap to dispense</span>
              </button>
              <p className="text-xs text-gray-400 mt-4">Last manual feed: {controlHistory.find(h => h.action === 'Manual Feed')?.time || 'Never'}</p>
            </div>
          )}

          {feedNowStep === 'selectPortion' && (
            <div className="animate-fade-in">
              <p className="text-sm text-gray-600 mb-4">Select portion to dispense:</p>
              <div className="flex items-center justify-center gap-4 mb-4">
                <PortionRing current={feedPortion} />
              </div>
              <div className="flex items-center justify-center gap-3 mb-4">
                <button
                  onClick={() => setFeedPortion(Math.max(10, feedPortion - 5))}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all active:scale-90"
                >
                  <Minus size={18} />
                </button>
                <span className="text-3xl font-bold text-gray-900 w-20 text-center">{feedPortion}g</span>
                <button
                  onClick={() => setFeedPortion(Math.min(300, feedPortion + 5))}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all active:scale-90"
                >
                  <Plus size={18} />
                </button>
              </div>
              <div className="flex justify-center gap-2 mb-6">
                {portionPresets.map(p => (
                  <button
                    key={p}
                    onClick={() => setFeedPortion(p)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      feedPortion === p ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-300' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {p}g
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={() => setFeedNowStep('idle')} className="btn-secondary">Cancel</button>
                <button onClick={handleFeedConfirm} className="btn-primary">
                  Dispense {feedPortion}g
                </button>
              </div>
            </div>
          )}

          {feedNowStep === 'confirm' && (
            <ConfirmDialog
              title="Confirm Feeding"
              message={`Dispense ${feedPortion}g of food for ${PET_PROFILE.name} right now?`}
              confirmLabel={`Yes, Feed ${feedPortion}g Now`}
              onConfirm={handleFeedExecute}
              onCancel={() => setFeedNowStep('selectPortion')}
            />
          )}

          {feedNowStep === 'dispensing' && (
            <div className="animate-fade-in py-8">
              <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mx-auto dispensing-animate">
                <Utensils size={36} className="text-indigo-500" />
              </div>
              <p className="text-lg font-semibold text-gray-700 mt-4">Dispensing {feedPortion}g...</p>
              <p className="text-sm text-gray-400 mt-1">Please wait</p>
            </div>
          )}

          {feedNowStep === 'success' && (
            <div className="animate-slide-up py-8">
              <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                <Check size={36} className="text-emerald-500" />
              </div>
              <p className="text-lg font-semibold text-emerald-700 mt-4">{feedPortion}g Dispensed!</p>
              <p className="text-sm text-gray-400 mt-1">{PET_PROFILE.name}'s bowl has been filled</p>
            </div>
          )}
        </div>

        {/* Mode Toggle + Portion Config */}
        <div className="space-y-4">
          {/* Mode Toggle */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Feeding Mode</h3>
            <div
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer"
              onClick={() => setShowModeConfirm(true)}
            >
              <div className="flex items-center gap-2">
                <Power size={16} className={isAutomatic ? 'text-emerald-500' : 'text-gray-400'} />
                <span className="text-sm font-medium text-gray-700">
                  {isAutomatic ? 'Automatic' : 'Manual'}
                </span>
              </div>
              <div
                className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 cursor-pointer ${
                  isAutomatic ? 'bg-emerald-500 justify-end' : 'bg-gray-300 justify-start'
                }`}
              >
                <div className="w-5 h-5 bg-white rounded-full shadow mx-0.5" />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {isAutomatic
                ? 'Food is dispensed automatically at scheduled times.'
                : 'Scheduled feedings are paused. Use "Feed Now" to dispense.'}
            </p>
          </div>

          {/* Per-Meal Portion Summary */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Portion Settings</h3>
            <div className="space-y-2">
              {schedule.meals.map(meal => (
                <div key={meal.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      meal.name === 'Breakfast' ? 'bg-orange-400' :
                      meal.name === 'Lunch' ? 'bg-teal-400' : 'bg-indigo-400'
                    }`} />
                    <span className="text-sm text-gray-700">{meal.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-800">{meal.portion}g</span>
                    <button
                      onClick={() => handleEditMeal(meal)}
                      className="text-xs text-indigo-500 hover:text-indigo-700 font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100 flex justify-between">
                <span className="text-xs text-gray-500">Daily total</span>
                <span className="text-xs font-semibold text-gray-700">
                  {schedule.meals.reduce((s, m) => s + m.portion, 0)}g
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Timeline */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-gray-700">Daily Schedule Timeline</h3>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            isAutomatic ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
          }`}>
            {isAutomatic ? 'Active' : 'Paused'}
          </span>
        </div>
        <ScheduleTimeline
          meals={schedule.meals}
          onEdit={handleEditMeal}
          disabled={!isAutomatic}
        />
        <p className="text-xs text-gray-400 mt-10">Click a meal marker to edit time and portion. Meals are spaced for optimal digestion.</p>
      </div>

      {/* Weekly Calendar View */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Weekly Schedule Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-gray-500 font-medium">Meal</th>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <th key={d} className="text-center py-2 px-2 text-gray-500 font-medium">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.meals.map(meal => (
                <tr key={meal.id} className="border-b border-gray-50">
                  <td className="py-2.5 px-3 font-medium text-gray-700">{meal.name}</td>
                  {Array(7).fill(0).map((_, i) => (
                    <td key={i} className="text-center py-2.5 px-2">
                      <div className="inline-flex flex-col items-center">
                        <span className="text-gray-600">{meal.time}</span>
                        <span className="text-gray-400">{meal.portion}g</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Control History */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <History size={16} className="text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-700">Control History</h3>
        </div>
        <div className="space-y-2">
          {controlHistory.map((entry, i) => (
            <div key={i} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  entry.action === 'Manual Feed' ? 'bg-indigo-400' :
                  entry.action === 'Schedule Updated' ? 'bg-teal-400' : 'bg-amber-400'
                }`} />
                <div>
                  <p className="text-xs font-medium text-gray-700">{entry.action}</p>
                  <p className="text-xs text-gray-400">{entry.detail}</p>
                </div>
              </div>
              <span className="text-xs text-gray-400">{entry.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mode Switch Confirmation */}
      {showModeConfirm && (
        <ConfirmDialog
          title={`Switch to ${isAutomatic ? 'Manual' : 'Automatic'} Mode?`}
          message={
            isAutomatic
              ? 'All scheduled feedings will be paused until you switch back. You\'ll need to use "Feed Now" for each meal.'
              : 'Scheduled feedings will resume. Food will be dispensed automatically at the configured times.'
          }
          confirmLabel={`Yes, Switch to ${isAutomatic ? 'Manual' : 'Automatic'}`}
          severity="warning"
          onConfirm={handleModeSwitch}
          onCancel={() => setShowModeConfirm(false)}
        />
      )}

      {/* Meal Edit Dialog */}
      {editingMeal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Edit {editingMeal.name}</h3>
              <button onClick={() => setEditingMeal(null)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X size={18} />
              </button>
            </div>

            {/* Time */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 block mb-2">Feeding Time</label>
              <input
                type="time"
                value={editTime}
                onChange={e => setEditTime(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none text-sm"
              />
            </div>

            {/* Portion */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 block mb-2">Portion Size</label>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setEditPortion(Math.max(10, editPortion - 5))}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>
                <div className="text-center">
                  <PortionRing current={editPortion} size={80} />
                </div>
                <button
                  onClick={() => setEditPortion(Math.min(300, editPortion + 5))}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">
                Recommended for {PET_PROFILE.weight}kg {PET_PROFILE.breed}: 100–130g per meal
              </p>
            </div>

            {/* Diff preview */}
            {(editTime !== editingMeal.time || editPortion !== editingMeal.portion) && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-lg text-xs">
                <p className="font-semibold text-amber-800 mb-1">Changes:</p>
                {editTime !== editingMeal.time && (
                  <p className="text-amber-700">Time: <span className="line-through">{editingMeal.time}</span> → <span className="font-semibold">{editTime}</span></p>
                )}
                {editPortion !== editingMeal.portion && (
                  <p className="text-amber-700">Portion: <span className="line-through">{editingMeal.portion}g</span> → <span className="font-semibold">{editPortion}g</span></p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button onClick={() => setEditingMeal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleSaveMeal} className="btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
