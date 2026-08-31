import {
  ChevronDown,
  ChevronRight,
  Star,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
} from 'lucide-react';
import { SatelliteStatus, SatelliteStats, ViewDensity } from '../types';
import CheckItem from './CheckItem';
import CopyButton from './CopyButton';

interface SatelliteCardProps {
  name: string;
  satellite: SatelliteStatus;
  stats: SatelliteStats;
  isPinned: boolean;
  isCollapsed: boolean;
  onTogglePin: (name: string) => void;
  onToggleCollapse: (name: string) => void;
  density?: ViewDensity;
  colorBlindMode?: boolean;
}

export default function SatelliteCard({
  name,
  satellite,
  stats,
  isPinned,
  isCollapsed,
  onTogglePin,
  onToggleCollapse,
  density = 'comfortable',
  colorBlindMode = false,
}: SatelliteCardProps) {
  const checks = Object.entries(satellite.checks);
  const isError = satellite.status === 'error';
  const hasWarnings = stats.warningCount > 0;
  const hasErrors = stats.errorCount > 0;

  const cardPadding = density === 'compact' ? 'p-3' : density === 'detailed' ? 'p-5' : 'p-4';
  const headerPadding = density === 'compact' ? 'px-3 py-2' : density === 'detailed' ? 'px-5 py-4' : 'px-4 py-3';
  const spacingClass = density === 'compact' ? 'space-y-1.5' : density === 'detailed' ? 'space-y-3' : 'space-y-2';

  return (
    <div
      className={`bg-gradient-to-br from-gray-800 to-gray-900 border rounded-xl overflow-hidden shadow-xl transition-all hover:shadow-2xl ${
        isError
          ? 'border-red-500/30 hover:border-red-500/50'
          : hasErrors
          ? 'border-red-500/20 hover:border-red-500/40'
          : hasWarnings
          ? 'border-yellow-500/20 hover:border-yellow-500/40'
          : 'border-gray-700/50 hover:border-gray-600/50'
      } ${isPinned ? 'ring-2 ring-blue-500/30' : ''}`}
    >
      {/* Header */}
      <div
        className={`${headerPadding} border-b backdrop-blur-sm ${
          isError
            ? 'bg-red-900/10 border-red-500/20'
            : hasErrors
            ? 'bg-red-900/5 border-red-500/10'
            : hasWarnings
            ? 'bg-yellow-900/5 border-yellow-500/10'
            : 'bg-white/5 border-gray-700/30'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Title and Controls */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              onClick={() => onToggleCollapse(name)}
              className="text-gray-400 hover:text-gray-200 transition-colors flex-shrink-0"
              title={isCollapsed ? 'Expand' : 'Collapse'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            <h3 className={`font-bold text-white tracking-tight truncate ${density === 'compact' ? 'text-base' : density === 'detailed' ? 'text-xl' : 'text-lg'}`}>
              {name}
            </h3>
            <button
              onClick={() => onTogglePin(name)}
              className={`flex-shrink-0 transition-colors ${
                isPinned ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'
              }`}
              title={isPinned ? 'Unpin' : 'Pin to top'}
            >
              <Star className={`w-4 h-4 ${isPinned ? 'fill-yellow-400' : ''}`} />
            </button>
          </div>

          {/* Status Badge and Stats */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {!isCollapsed && stats.totalChecks > 0 && (
              <div className="hidden sm:flex items-center gap-2 text-xs">
                {hasErrors && (
                  <div className="flex items-center gap-1 text-red-400">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{stats.errorCount}</span>
                  </div>
                )}
                {hasWarnings && (
                  <div className="flex items-center gap-1 text-yellow-400">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{stats.warningCount}</span>
                  </div>
                )}
                {!hasErrors && !hasWarnings && (
                  <div className="flex items-center gap-1 text-green-400">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{stats.okCount}</span>
                  </div>
                )}
              </div>
            )}

            <div
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                isError
                  ? 'bg-red-500/10 text-red-400 ring-1 ring-red-500/30'
                  : 'bg-green-500/10 text-green-400 ring-1 ring-green-500/30'
              }`}
            >
              {isError ? (
                <>
                  <AlertCircle className="w-3 h-3" />
                  <span className="hidden sm:inline">Error</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-3 h-3" />
                  <span className="hidden sm:inline">OK</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Health Percentage - Only show when not collapsed */}
        {!isCollapsed && stats.totalChecks > 0 && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 bg-gray-700/30 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  stats.healthPercentage === 100
                    ? 'bg-gradient-to-r from-green-500 to-green-400'
                    : stats.healthPercentage >= 75
                    ? 'bg-gradient-to-r from-yellow-500 to-yellow-400'
                    : 'bg-gradient-to-r from-red-500 to-red-400'
                }`}
                style={{ width: `${stats.healthPercentage}%` }}
              />
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="font-medium">{stats.healthPercentage}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      {!isCollapsed && (
        <div className={cardPadding}>
          {satellite.error ? (
            <div className="text-red-400 bg-red-900/10 border border-red-500/30 rounded-lg px-3 py-2.5 group">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Connection Error
                  </p>
                  <p className="text-xs opacity-90">{satellite.error}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <CopyButton text={satellite.error} size="sm" />
                </div>
              </div>
            </div>
          ) : (
            <div className={spacingClass}>
              {checks.length === 0 ? (
                <p className="text-gray-400 text-sm">No checks configured</p>
              ) : (
                checks.map(([checkName, result]) => (
                  <CheckItem
                    key={checkName}
                    name={checkName}
                    result={result}
                    density={density}
                    colorBlindMode={colorBlindMode}
                  />
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

