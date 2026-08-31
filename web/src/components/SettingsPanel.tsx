import {
  Settings,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  Grid3x3,
  Eye,
  SortAsc,
  X,
} from 'lucide-react';
import { UserPreferences, ViewDensity, SortBy } from '../types';
import { useState } from 'react';

interface SettingsPanelProps {
  preferences: UserPreferences;
  onPreferencesChange: (preferences: UserPreferences) => void;
}

export default function SettingsPanel({ preferences, onPreferencesChange }: SettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updatePreference = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    onPreferencesChange({ ...preferences, [key]: value });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 text-gray-400 hover:text-gray-200 transition-all"
        title="Settings"
      >
        <Settings className="w-5 h-5" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Settings Panel */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-xl shadow-2xl z-50 p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-gray-700/50 text-gray-400 hover:text-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Theme */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  {preferences.theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  Theme
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => updatePreference('theme', 'dark')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      preferences.theme === 'dark'
                        ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/40'
                        : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    Dark
                  </button>
                  <button
                    onClick={() => updatePreference('theme', 'light')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      preferences.theme === 'light'
                        ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/40'
                        : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    Light
                  </button>
                </div>
              </div>

              {/* View Density */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Grid3x3 className="w-4 h-4" />
                  View Density
                </label>
                <div className="flex gap-2">
                  {(['compact', 'comfortable', 'detailed'] as ViewDensity[]).map((density) => (
                    <button
                      key={density}
                      onClick={() => updatePreference('density', density)}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                        preferences.density === density
                          ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/40'
                          : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
                      }`}
                    >
                      {density === 'compact' && <Minimize2 className="w-3.5 h-3.5" />}
                      {density === 'comfortable' && <Grid3x3 className="w-3.5 h-3.5" />}
                      {density === 'detailed' && <Maximize2 className="w-3.5 h-3.5" />}
                      {density.charAt(0).toUpperCase() + density.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <SortAsc className="w-4 h-4" />
                  Sort Satellites By
                </label>
                <div className="flex gap-2">
                  {(['name', 'status', 'health'] as SortBy[]).map((sort) => (
                    <button
                      key={sort}
                      onClick={() => updatePreference('sortBy', sort)}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        preferences.sortBy === sort
                          ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/40'
                          : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
                      }`}
                    >
                      {sort.charAt(0).toUpperCase() + sort.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accessibility */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Eye className="w-4 h-4" />
                  Accessibility
                </label>
                <label className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 cursor-pointer transition-all">
                  <span className="text-sm text-gray-300">Color-blind Friendly Mode</span>
                  <input
                    type="checkbox"
                    checked={preferences.colorBlindMode}
                    onChange={(e) => updatePreference('colorBlindMode', e.target.checked)}
                    className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-500 focus:ring-2 focus:ring-blue-500/50"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  Adds patterns and icons alongside colors for better visibility
                </p>
              </div>

              {/* Keyboard Shortcuts Info */}
              <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-400 mb-2">Keyboard Shortcuts</h3>
                <div className="space-y-1 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>Refresh</span>
                    <kbd className="px-2 py-0.5 bg-gray-700/50 rounded text-gray-300 font-mono">R</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>Focus Search</span>
                    <kbd className="px-2 py-0.5 bg-gray-700/50 rounded text-gray-300 font-mono">F</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>Toggle Settings</span>
                    <kbd className="px-2 py-0.5 bg-gray-700/50 rounded text-gray-300 font-mono">S</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span>Toggle Problems</span>
                    <kbd className="px-2 py-0.5 bg-gray-700/50 rounded text-gray-300 font-mono">P</kbd>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
