import { useState, useEffect } from 'react';
import {
  Thermometer, Droplets, Wifi, WifiOff, Eye, EyeOff,
  Clock, Weight, Battery, Activity, Camera, Cpu, Radio,
  ChevronDown, ChevronUp, RefreshCw
} from 'lucide-react';
import { generateSensorData, generateLatestFeeding, PET_PROFILE, rand, randInt } from '../data/simulatedData';

// ── Radial Gauge Component ────────────────────────────────
function RadialGauge({ value, min, max, unit, label, zones, size = 160 }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 10;
  const percentage = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const dashOffset = circumference * (1 - percentage * 0.75);

  // Determine zone color
  let color = '#10B981';
  if (zones) {
    for (const zone of zones) {
      if (value >= zone.min && value <= zone.max) {
        color = zone.color;
        break;
      }
    }
  }

  const statusLabel = zones?.find(z => value >= z.min && value <= z.max)?.label || 'Normal';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.85} viewBox="0 0 120 102">
        {/* Background arc */}
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * 0.25}
          strokeLinecap="round"
          transform="rotate(135 60 60)"
        />
        {/* Value arc */}
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform="rotate(135 60 60)"
          className="transition-all duration-700 ease-out"
          style={{ filter: `drop-shadow(0 0 4px ${color}40)` }}
        />
        {/* Center text */}
        <text x="60" y="55" textAnchor="middle" className="text-2xl font-bold" fill="#1E293B" fontSize="20" fontWeight="700">
          {typeof value === 'number' ? value.toFixed(1) : value}
        </text>
        <text x="60" y="72" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="500">
          {unit}
        </text>
      </svg>
      <span className="text-xs font-medium text-gray-600 -mt-1">{label}</span>
      <span className="text-xs font-semibold mt-0.5" style={{ color }}>{statusLabel}</span>
    </div>
  );
}

// ── Hopper Fill Bar ───────────────────────────────────────
function HopperFillBar({ level }) {
  let color = '#10B981';
  let label = 'Good';
  if (level < 10) { color = '#EF4444'; label = 'Critical'; }
  else if (level < 30) { color = '#F59E0B'; label = 'Low'; }

  const refillDays = Math.max(1, Math.round(level / 12));

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-32 bg-gray-100 rounded-xl border-2 border-gray-200 overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 rounded-b-lg transition-all duration-700"
          style={{
            height: `${level}%`,
            background: `linear-gradient(to top, ${color}, ${color}CC)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-gray-700 drop-shadow-sm bg-white/60 px-1.5 py-0.5 rounded">
            {level}%
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-gray-600 mt-2">Hopper Level</span>
      <span className="text-xs font-semibold" style={{ color }}>{label}</span>
      <span className="text-xs text-gray-400 mt-0.5">~{refillDays}d until refill</span>
    </div>
  );
}

// ── Pet Presence Indicator ────────────────────────────────
function PetPresence({ detected, lastDetected }) {
  return (
    <div className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${
      detected
        ? 'border-teal-200 bg-teal-50'
        : 'border-gray-200 bg-gray-50'
    }`}>
      <div className={`text-4xl mb-2 transition-all duration-300 ${detected ? 'scale-110' : 'scale-100 opacity-40'}`}>
        🐾
      </div>
      <span className={`text-sm font-semibold ${detected ? 'text-teal-700' : 'text-gray-400'}`}>
        {detected ? 'Pet Detected' : 'No Pet'}
      </span>
      <span className="text-xs text-gray-400 mt-1">
        {detected ? 'Near bowl now' : `Last seen: ${lastDetected}`}
      </span>
      {detected && <span className="mt-1 status-dot bg-teal-400 live-pulse" />}
    </div>
  );
}

// ── Status Card ───────────────────────────────────────────
function StatusCard({ icon: Icon, label, value, unit, status, color, lastUpdated, children }) {
  const [expanded, setExpanded] = useState(false);
  const statusColors = {
    normal: 'text-emerald-600 bg-emerald-50',
    warning: 'text-amber-600 bg-amber-50',
    critical: 'text-red-600 bg-red-50',
  };

  return (
    <div
      className="card cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center">
            <Icon size={18} style={{ color }} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">{label}</p>
            <p className="text-xl font-bold text-gray-900">
              {value}<span className="text-sm font-medium text-gray-400 ml-1">{unit}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[status] || statusColors.normal}`}>
            {status === 'normal' ? 'Normal' : status === 'warning' ? 'Warning' : 'Critical'}
          </span>
          {expanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
        </div>
      </div>
      <div className="text-xs text-gray-400 mt-2">
        <Clock size={10} className="inline mr-1" />
        Last updated: {lastUpdated}
      </div>
      {expanded && children && (
        <div className="mt-3 pt-3 border-t border-gray-100 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
}

// ── Main Monitoring Dashboard ─────────────────────────────
export default function MonitoringDashboard() {
  const [sensorData, setSensorData] = useState(generateSensorData());
  const [latestFeeding, setLatestFeeding] = useState(generateLatestFeeding());
  const [secondsAgo, setSecondsAgo] = useState(3);
  const [lastDetectedTime] = useState('12 min ago');

  // Simulate real-time updates
  useEffect(() => {
    const sensorInterval = setInterval(() => {
      setSensorData(prev => ({
        ...prev,
        bowlWeight: Math.round((prev.bowlWeight + rand(-3, 3)) * 10) / 10,
        hopperLevel: Math.max(5, Math.min(100, prev.hopperLevel + randInt(-1, 1))),
        temperature: Math.round((prev.temperature + rand(-0.3, 0.3)) * 10) / 10,
        humidity: Math.round((prev.humidity + rand(-0.5, 0.5)) * 10) / 10,
        petPresent: Math.random() > 0.5 ? prev.petPresent : !prev.petPresent,
        wifiStrength: Math.max(-70, Math.min(-25, prev.wifiStrength + randInt(-2, 2))),
        lastSync: new Date(),
      }));
      setSecondsAgo(randInt(1, 5));
    }, 3000);

    return () => clearInterval(sensorInterval);
  }, []);

  const bowlStatus = sensorData.bowlWeight < 20 ? 'critical' : sensorData.bowlWeight < 60 ? 'warning' : 'normal';
  const hopperStatus = sensorData.hopperLevel < 10 ? 'critical' : sensorData.hopperLevel < 30 ? 'warning' : 'normal';
  const bowlWeight = Math.max(0, Math.min(200, sensorData.bowlWeight));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Quick Status Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatusCard
          icon={Weight}
          label="Bowl Weight"
          value={bowlWeight.toFixed(1)}
          unit="g"
          status={bowlStatus}
          color="#6366F1"
          lastUpdated={`${secondsAgo} sec ago`}
        >
          <div className="text-xs text-gray-500 space-y-1">
            <p>Range: 0 – 200g</p>
            <p>Normal for {PET_PROFILE.name}: 0 – 120g</p>
            <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(bowlWeight / 200) * 100}%`, backgroundColor: bowlStatus === 'normal' ? '#10B981' : bowlStatus === 'warning' ? '#F59E0B' : '#EF4444' }}
              />
            </div>
          </div>
        </StatusCard>

        <StatusCard
          icon={Battery}
          label="Hopper Level"
          value={sensorData.hopperLevel}
          unit="%"
          status={hopperStatus}
          color="#14B8A6"
          lastUpdated={`${secondsAgo} sec ago`}
        >
          <div className="text-xs text-gray-500 space-y-1">
            <p>Estimated refill: ~{Math.max(1, Math.round(sensorData.hopperLevel / 12))} days</p>
            <p>Capacity: ~2.5kg dry food</p>
          </div>
        </StatusCard>

        <StatusCard
          icon={Thermometer}
          label="Temperature"
          value={sensorData.temperature.toFixed(1)}
          unit="°C"
          status={sensorData.temperature > 32 ? 'warning' : 'normal'}
          color="#F59E0B"
          lastUpdated={`${secondsAgo} sec ago`}
        >
          <div className="text-xs text-gray-500">
            <p>Normal range: 24°C – 32°C</p>
            <p>Sensor: DHT22</p>
          </div>
        </StatusCard>

        <StatusCard
          icon={Droplets}
          label="Humidity"
          value={sensorData.humidity.toFixed(1)}
          unit="%"
          status={sensorData.humidity > 75 ? 'warning' : 'normal'}
          color="#6366F1"
          lastUpdated={`${secondsAgo} sec ago`}
        >
          <div className="text-xs text-gray-500">
            <p>Normal range: 40% – 75%</p>
            <p>High humidity may affect food freshness</p>
          </div>
        </StatusCard>
      </div>

      {/* Main Gauges + Pet Presence Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gauges Card */}
        <div className="card lg:col-span-2">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Live Sensor Gauges</h3>
          <div className="flex flex-wrap items-center justify-around gap-6">
            <RadialGauge
              value={bowlWeight}
              min={0}
              max={200}
              unit="grams"
              label="Bowl Weight"
              zones={[
                { min: 0, max: 20, color: '#EF4444', label: 'Empty' },
                { min: 20, max: 60, color: '#F59E0B', label: 'Partial' },
                { min: 60, max: 200, color: '#10B981', label: 'Full' },
              ]}
            />
            <HopperFillBar level={sensorData.hopperLevel} />
            <RadialGauge
              value={sensorData.temperature}
              min={15}
              max={45}
              unit="°C"
              label="Temperature"
              size={130}
              zones={[
                { min: 15, max: 24, color: '#6366F1', label: 'Cool' },
                { min: 24, max: 32, color: '#10B981', label: 'Normal' },
                { min: 32, max: 45, color: '#EF4444', label: 'Hot' },
              ]}
            />
            <RadialGauge
              value={sensorData.humidity}
              min={0}
              max={100}
              unit="%"
              label="Humidity"
              size={130}
              zones={[
                { min: 0, max: 40, color: '#F59E0B', label: 'Dry' },
                { min: 40, max: 75, color: '#10B981', label: 'Normal' },
                { min: 75, max: 100, color: '#EF4444', label: 'High' },
              ]}
            />
          </div>
        </div>

        {/* Pet Presence + Latest Feeding */}
        <div className="space-y-4">
          <PetPresence
            detected={sensorData.petPresent}
            lastDetected={lastDetectedTime}
          />
          {/* Latest Feeding Card */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Latest Feeding</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Meal</span>
                <span className="text-xs font-medium text-gray-800">{latestFeeding.meal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Time</span>
                <span className="text-xs font-medium text-gray-800">{latestFeeding.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Consumed</span>
                <span className="text-xs font-bold text-indigo-600">
                  {latestFeeding.consumed}g of {latestFeeding.dispensed}g
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Duration</span>
                <span className="text-xs font-medium text-gray-800">{latestFeeding.duration}</span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    latestFeeding.behaviorLabel === 'Normal'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}>
                    {latestFeeding.behaviorLabel}
                  </span>
                  <span className="text-xs text-gray-400">{latestFeeding.confidence}% confidence</span>
                </div>
              </div>
              {/* Consumption bar */}
              <div className="mt-2">
                <div className="w-full h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, (latestFeeding.consumed / latestFeeding.dispensed) * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">
                  {Math.round((latestFeeding.consumed / latestFeeding.dispensed) * 100)}% consumed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Device & System Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Device & System Status</h3>
          <div className="flex items-center gap-2">
            {sensorData.deviceOnline ? (
              <>
                <Wifi size={14} className="text-emerald-500" />
                <span className="text-xs font-medium text-emerald-600">Online</span>
              </>
            ) : (
              <>
                <WifiOff size={14} className="text-red-500" />
                <span className="text-xs font-medium text-red-600">Offline</span>
              </>
            )}
            <span className="text-xs text-gray-400 ml-2">Last sync: {secondsAgo} sec ago</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {[
            { icon: Cpu, label: 'ESP32', status: sensorData.deviceOnline, detail: `Uptime: ${sensorData.uptime}` },
            { icon: Weight, label: 'Load Cell', status: sensorData.sensors.loadCell, detail: `${bowlWeight.toFixed(1)}g` },
            { icon: Activity, label: 'Ultrasonic', status: sensorData.sensors.ultrasonic, detail: `${sensorData.hopperLevel}%` },
            { icon: Eye, label: 'PIR', status: sensorData.sensors.pir, detail: sensorData.petPresent ? 'Triggered' : 'Idle' },
            { icon: Thermometer, label: 'DHT22', status: sensorData.sensors.dht22, detail: `${sensorData.temperature.toFixed(1)}°C` },
            { icon: Camera, label: 'Camera', status: sensorData.sensors.camera, detail: 'Ready' },
            { icon: Radio, label: 'Wi-Fi', status: true, detail: `${sensorData.wifiStrength} dBm` },
          ].map(sensor => (
            <div
              key={sensor.label}
              className={`flex flex-col items-center p-3 rounded-lg border transition-all ${
                sensor.status ? 'border-emerald-100 bg-emerald-50/50' : 'border-red-100 bg-red-50/50'
              }`}
            >
              <sensor.icon size={16} className={sensor.status ? 'text-emerald-500' : 'text-red-500'} />
              <span className="text-xs font-medium text-gray-700 mt-1">{sensor.label}</span>
              <span className={`text-xs mt-0.5 ${sensor.status ? 'text-emerald-600' : 'text-red-600'}`}>
                {sensor.status ? 'Active' : 'Error'}
              </span>
              <span className="text-xs text-gray-400 mt-0.5">{sensor.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
