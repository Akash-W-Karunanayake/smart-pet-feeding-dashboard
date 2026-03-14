import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  CalendarClock,
  BrainCircuit,
  Menu,
  X,
  Wifi,
  Dog,
} from 'lucide-react';
import { PET_PROFILE } from '../data/simulatedData';

const navItems = [
  { to: '/monitoring', icon: Activity, label: 'Real-Time Monitor', desc: 'What is happening now?' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', desc: 'What patterns are forming?' },
  { to: '/schedule', icon: CalendarClock, label: 'Schedule & Control', desc: 'What can you change?' },
  { to: '/decisions', icon: BrainCircuit, label: 'Decision Support', desc: 'What does AI recommend?' },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentPage = navItems.find(n => location.pathname.startsWith(n.to));

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="px-6 py-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg">
                🐾
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900">PetFeed Smart</h1>
                <p className="text-xs text-gray-500">IoT Dashboard</p>
              </div>
            </div>
          </div>

          {/* Pet Profile Card */}
          <div className="mx-4 mt-4 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl">
                {PET_PROFILE.avatar}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{PET_PROFILE.name}</h2>
                <p className="text-xs text-gray-500">{PET_PROFILE.breed} &middot; {PET_PROFILE.weight}kg &middot; {PET_PROFILE.age}yr</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              <Wifi size={12} className="text-emerald-500" />
              <span className="text-xs text-emerald-600 font-medium">Device Online</span>
              <span className="ml-auto text-xs text-gray-400">ESP32</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 mt-6 space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      size={20}
                      className={isActive ? 'text-indigo-500' : 'text-gray-400 group-hover:text-gray-600'}
                    />
                    <div>
                      <div>{item.label}</div>
                      <div className={`text-xs mt-0.5 ${isActive ? 'text-indigo-400' : 'text-gray-400'}`}>
                        {item.desc}
                      </div>
                    </div>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">Smart IoT Pet Feeding System</p>
            <p className="text-xs text-gray-300 text-center mt-1">Prototype v1.0</p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-8 py-3 flex items-center gap-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {currentPage?.label || 'Dashboard'}
            </h2>
            <p className="text-xs text-gray-500 hidden sm:block">
              {currentPage?.desc}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full">
              <span className="status-dot bg-emerald-400 live-pulse" />
              <span className="text-xs font-medium text-emerald-700">Live</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
              <Dog size={14} />
              <span>{PET_PROFILE.name}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
