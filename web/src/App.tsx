import { useEffect, useState, useRef } from 'react';
import { AggregatedStatus, FilterSettings, UserPreferences } from './types';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { getTotalProblemCount } from './utils/satelliteUtils';

const STORAGE_KEYS = {
  PREFERENCES: 'quirky-preferences',
  FILTERS: 'quirky-filters',
};

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  density: 'comfortable',
  colorBlindMode: false,
  pinnedSatellites: [],
  collapsedSatellites: [],
  sortBy: 'status',
};

const DEFAULT_FILTERS: FilterSettings = {
  search: '',
  statusFilter: 'all',
  showOnlyProblems: false,
};

function App() {
  const [status, setStatus] = useState<AggregatedStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load preferences from localStorage
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
      return stored ? { ...DEFAULT_PREFERENCES, ...JSON.parse(stored) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  // Load filters from sessionStorage (reset on page reload)
  const [filters, setFilters] = useState<FilterSettings>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEYS.FILTERS);
      return stored ? { ...DEFAULT_FILTERS, ...JSON.parse(stored) } : DEFAULT_FILTERS;
    } catch {
      return DEFAULT_FILTERS;
    }
  });

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Save preferences to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
    } catch (err) {
      console.error('Failed to save preferences:', err);
    }
  }, [preferences]);

  // Save filters to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters));
    } catch (err) {
      console.error('Failed to save filters:', err);
    }
  }, [filters]);

  // Apply theme
  useEffect(() => {
    if (preferences.theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [preferences.theme]);

  const fetchStatus = async (showRefreshingState = false) => {
    if (showRefreshingState) {
      setIsRefreshing(true);
    }

    try {
      const response = await fetch('/api/status');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setStatus(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch status');
    } finally {
      setLoading(false);
      if (showRefreshingState) {
        setIsRefreshing(false);
      }
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(() => fetchStatus(), 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'r':
          e.preventDefault();
          fetchStatus(true);
          break;
        case 'f':
          e.preventDefault();
          // Focus search input
          const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
          searchInput?.focus();
          break;
        case 's':
          e.preventDefault();
          // Toggle settings (handled by SettingsPanel)
          const settingsButton = document.querySelector('[title="Settings"]') as HTMLButtonElement;
          settingsButton?.click();
          break;
        case 'p':
          e.preventDefault();
          // Toggle problems only filter
          setFilters((prev) => ({ ...prev, showOnlyProblems: !prev.showOnlyProblems }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleTogglePin = (name: string) => {
    setPreferences((prev) => ({
      ...prev,
      pinnedSatellites: prev.pinnedSatellites.includes(name)
        ? prev.pinnedSatellites.filter((s) => s !== name)
        : [...prev.pinnedSatellites, name],
    }));
  };

  const handleToggleCollapse = (name: string) => {
    setPreferences((prev) => ({
      ...prev,
      collapsedSatellites: prev.collapsedSatellites.includes(name)
        ? prev.collapsedSatellites.filter((s) => s !== name)
        : [...prev.collapsedSatellites, name],
    }));
  };

  const problemCount = status ? getTotalProblemCount(status.satellites) : 0;
  const totalSatellites = status ? Object.keys(status.satellites).length : 0;

  const themeClass = preferences.theme === 'light' ? 'bg-gray-50' : 'bg-gray-900';

  return (
    <div className={`min-h-screen ${themeClass}`}>
      <Header
        all_ok={status?.all_ok ?? true}
        last_update={status?.last_update}
        totalSatellites={totalSatellites}
        problemCount={problemCount}
        preferences={preferences}
        onPreferencesChange={setPreferences}
      />

      <main className="container mx-auto px-4 py-8">
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-400 text-xl">Loading...</div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-500 text-red-400 px-6 py-4 rounded-lg">
            <h3 className="font-bold mb-2">Error</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && status && (
          <Dashboard
            status={status}
            filters={filters}
            preferences={preferences}
            onRefresh={() => fetchStatus(true)}
            onFiltersChange={setFilters}
            onTogglePin={handleTogglePin}
            onToggleCollapse={handleToggleCollapse}
            isRefreshing={isRefreshing}
          />
        )}
      </main>
    </div>
  );
}

export default App;

