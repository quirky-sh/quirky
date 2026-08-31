import { Search, X, Filter, AlertCircle, AlertTriangle, CheckCircle, Circle } from 'lucide-react';
import { FilterSettings } from '../types';

interface FilterBarProps {
  filters: FilterSettings;
  onFiltersChange: (filters: FilterSettings) => void;
  totalCount: number;
  filteredCount: number;
}

export default function FilterBar({ filters, onFiltersChange, totalCount, filteredCount }: FilterBarProps) {
  const handleSearchChange = (search: string) => {
    onFiltersChange({ ...filters, search });
  };

  const handleStatusFilter = (statusFilter: FilterSettings['statusFilter']) => {
    onFiltersChange({ ...filters, statusFilter });
  };

  const clearSearch = () => {
    onFiltersChange({ ...filters, search: '' });
  };

  const toggleProblems = () => {
    onFiltersChange({ ...filters, showOnlyProblems: !filters.showOnlyProblems });
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-xl p-4 space-y-3">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search satellites..."
          value={filters.search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-10 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
        />
        {filters.search && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Status Filters and Quick Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Filter className="w-3.5 h-3.5" />
          <span>Status:</span>
        </div>

        <button
          onClick={() => handleStatusFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            filters.statusFilter === 'all'
              ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/40'
              : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
          }`}
        >
          <Circle className="w-3 h-3" />
          All
        </button>

        <button
          onClick={() => handleStatusFilter('ok')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            filters.statusFilter === 'ok'
              ? 'bg-green-500/20 text-green-400 ring-1 ring-green-500/40'
              : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
          }`}
        >
          <CheckCircle className="w-3 h-3" />
          OK
        </button>

        <button
          onClick={() => handleStatusFilter('warning')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            filters.statusFilter === 'warning'
              ? 'bg-yellow-500/20 text-yellow-400 ring-1 ring-yellow-500/40'
              : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
          }`}
        >
          <AlertTriangle className="w-3 h-3" />
          Warning
        </button>

        <button
          onClick={() => handleStatusFilter('error')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            filters.statusFilter === 'error'
              ? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/40'
              : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
          }`}
        >
          <AlertCircle className="w-3 h-3" />
          Error
        </button>

        <div className="flex-1 min-w-max" />

        {/* Problems Only Toggle */}
        <button
          onClick={toggleProblems}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
            filters.showOnlyProblems
              ? 'bg-orange-500/20 text-orange-400 ring-1 ring-orange-500/40'
              : 'bg-gray-700/30 text-gray-400 hover:bg-gray-700/50'
          }`}
        >
          <AlertCircle className="w-3 h-3" />
          Problems Only
        </button>

        {/* Results Count */}
        <div className="text-xs text-gray-400 px-2">
          {filteredCount === totalCount ? (
            <span>{totalCount} satellites</span>
          ) : (
            <span>
              {filteredCount} / {totalCount} satellites
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
