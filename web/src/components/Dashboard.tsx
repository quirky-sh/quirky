import { RefreshCw, AlertCircle, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { AggregatedStatus, FilterSettings, UserPreferences } from '../types';
import SatelliteCard from './SatelliteCard';
import FilterBar from './FilterBar';
import {
  calculateSatelliteStats,
  filterSatellites,
  sortSatellites,
} from '../utils/satelliteUtils';

interface DashboardProps {
  status: AggregatedStatus;
  filters: FilterSettings;
  preferences: UserPreferences;
  onRefresh: () => void;
  onFiltersChange: (filters: FilterSettings) => void;
  onTogglePin: (name: string) => void;
  onToggleCollapse: (name: string) => void;
  isRefreshing?: boolean;
}

export default function Dashboard({
  status,
  filters,
  preferences,
  onRefresh,
  onFiltersChange,
  onTogglePin,
  onToggleCollapse,
  isRefreshing = false,
}: DashboardProps) {
  const allSatellites = Object.entries(status.satellites);
  const filteredSatellites = filterSatellites(status.satellites, filters);
  const sortedSatellites = sortSatellites(
    filteredSatellites,
    preferences.sortBy,
    preferences.pinnedSatellites
  );

  // Calculate overall statistics
  const totalStats = {
    total: allSatellites.length,
    ok: 0,
    warnings: 0,
    errors: 0,
    checks: 0,
  };

  allSatellites.forEach(([, satellite]) => {
    const stats = calculateSatelliteStats(satellite);
    totalStats.checks += stats.totalChecks;

    if (satellite.error) {
      totalStats.errors++;
    } else if (stats.errorCount > 0) {
      totalStats.errors++;
    } else if (stats.warningCount > 0) {
      totalStats.warnings++;
    } else {
      totalStats.ok++;
    }
  });

  const gridCols =
    preferences.density === 'compact'
      ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-4'
      : preferences.density === 'detailed'
      ? 'grid-cols-1 xl:grid-cols-2'
      : 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3';

  return (
    <div className="space-y-4">
      {/* Summary Banner */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-2xl font-bold text-white">{totalStats.total}</div>
                <div className="text-xs text-gray-400">Satellites</div>
              </div>
            </div>

            <div className="h-10 w-px bg-gray-700/50" />

            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-2xl font-bold text-green-400">{totalStats.ok}</div>
                <div className="text-xs text-gray-400">Healthy</div>
              </div>
            </div>

            {totalStats.warnings > 0 && (
              <>
                <div className="h-10 w-px bg-gray-700/50" />
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <div>
                    <div className="text-2xl font-bold text-yellow-400">{totalStats.warnings}</div>
                    <div className="text-xs text-gray-400">Warnings</div>
                  </div>
                </div>
              </>
            )}

            {totalStats.errors > 0 && (
              <>
                <div className="h-10 w-px bg-gray-700/50" />
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <div>
                    <div className="text-2xl font-bold text-red-400">{totalStats.errors}</div>
                    <div className="text-xs text-gray-400">Errors</div>
                  </div>
                </div>
              </>
            )}
          </div>

          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all font-medium shadow-lg shadow-blue-900/50 hover:shadow-blue-900/70 text-sm flex items-center gap-2 ${
              isRefreshing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFiltersChange={onFiltersChange}
        totalCount={allSatellites.length}
        filteredCount={sortedSatellites.length}
      />

      {/* Satellites Grid */}
      {sortedSatellites.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-xl p-8 sm:p-12 text-center">
          <p className="text-gray-400 text-base sm:text-lg">
            {allSatellites.length === 0 ? 'No satellites configured' : 'No satellites match your filters'}
          </p>
          {allSatellites.length > 0 && (
            <button
              onClick={() =>
                onFiltersChange({
                  search: '',
                  statusFilter: 'all',
                  showOnlyProblems: false,
                })
              }
              className="mt-4 px-4 py-2 bg-gray-700/50 hover:bg-gray-700/70 text-white rounded-lg transition-all text-sm"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className={`grid ${gridCols} gap-4`}>
          {sortedSatellites.map(([name, satellite]) => {
            const stats = calculateSatelliteStats(satellite);
            return (
              <SatelliteCard
                key={name}
                name={name}
                satellite={satellite}
                stats={stats}
                isPinned={preferences.pinnedSatellites.includes(name)}
                isCollapsed={preferences.collapsedSatellites.includes(name)}
                onTogglePin={onTogglePin}
                onToggleCollapse={onToggleCollapse}
                density={preferences.density}
                colorBlindMode={preferences.colorBlindMode}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

