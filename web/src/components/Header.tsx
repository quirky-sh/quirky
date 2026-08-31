import { AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import SettingsPanel from './SettingsPanel';
import { UserPreferences } from '../types';

interface HeaderProps {
  all_ok: boolean;
  last_update?: string;
  totalSatellites: number;
  problemCount: number;
  preferences: UserPreferences;
  onPreferencesChange: (preferences: UserPreferences) => void;
}

export default function Header({
  all_ok,
  last_update,
  totalSatellites,
  problemCount,
  preferences,
  onPreferencesChange,
}: HeaderProps) {
  const isStale = last_update
    ? Date.now() - new Date(last_update).getTime() > 5 * 60 * 1000
    : false;

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700/50 shadow-xl backdrop-blur-sm">
      <div className="container mx-auto px-3 sm:px-6 py-2 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          {/* Logo and Title */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className="w-7 h-7 sm:w-10 sm:h-10 bg-contain bg-no-repeat bg-center flex-shrink-0"
              style={{
                backgroundImage: 'url(/logo.png)',
              }}
              aria-label="Quirky logo"
            />
            <h1
              className="text-xl sm:text-3xl font-black text-white tracking-tight"
              style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}
            >
              quirky
            </h1>
          </div>

          {/* Status and Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Stats - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-3 text-xs text-gray-400">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{totalSatellites} satellites</span>
              </div>
              {problemCount > 0 && (
                <div className="flex items-center gap-1.5 text-orange-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{problemCount} {problemCount === 1 ? 'issue' : 'issues'}</span>
                </div>
              )}
            </div>

            {/* Status Badge */}
            <div
              className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-sm font-medium whitespace-nowrap flex items-center gap-1.5 ${
                all_ok
                  ? 'bg-green-500/10 text-green-400 ring-1 ring-green-500/30'
                  : 'bg-red-500/10 text-red-400 ring-1 ring-red-500/30'
              }`}
            >
              {all_ok ? (
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              ) : (
                <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              )}
              <span className="hidden sm:inline">
                {all_ok ? 'All Systems Operational' : 'Issues Detected'}
              </span>
              <span className="sm:hidden">{all_ok ? 'OK' : 'Issues'}</span>
            </div>

            {/* Last Updated */}
            {last_update && (
              <div
                className={`hidden sm:flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${
                  isStale ? 'text-orange-400' : 'text-gray-400'
                }`}
                title={isStale ? 'Data is more than 5 minutes old' : ''}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {new Date(last_update).toLocaleString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                {isStale && <span className="text-orange-500">⚠</span>}
              </div>
            )}

            {/* Settings */}
            <SettingsPanel preferences={preferences} onPreferencesChange={onPreferencesChange} />
          </div>
        </div>
      </div>
    </header>
  );
}
