import { useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MonitoringDashboard from './pages/MonitoringDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import ScheduleDashboard from './pages/ScheduleDashboard';
import DecisionDashboard from './pages/DecisionDashboard';
import { generateFeedingHistory, generateHeatmapData, DEFAULT_SCHEDULE } from './data/simulatedData';

export default function App() {
  const feedingHistory = useMemo(() => generateFeedingHistory(90), []);
  const heatmapData = useMemo(() => generateHeatmapData(), []);
  const [schedule, setSchedule] = useState(DEFAULT_SCHEDULE);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/monitoring" replace />} />
          <Route path="/monitoring" element={<MonitoringDashboard />} />
          <Route
            path="/analytics"
            element={<AnalyticsDashboard feedingHistory={feedingHistory} heatmapData={heatmapData} />}
          />
          <Route
            path="/schedule"
            element={<ScheduleDashboard schedule={schedule} setSchedule={setSchedule} addToast={addToast} />}
          />
          <Route
            path="/decisions"
            element={<DecisionDashboard schedule={schedule} setSchedule={setSchedule} addToast={addToast} />}
          />
        </Routes>
      </Layout>

      {/* Global Toast Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`toast-animate px-5 py-3 rounded-lg shadow-lg text-white text-sm font-medium ${
              toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'error' ? 'bg-red-500' : 'bg-amber-500'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </>
  );
}
