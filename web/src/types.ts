export type HealthStatus = 'ok' | 'warning' | 'error';

export interface HealthResult {
  status: HealthStatus;
  message: string;
  data: any;
}

export interface SatelliteStatus {
  name: string;
  status: 'ok' | 'error';
  checks: Record<string, HealthResult>;
  error?: string;
}

export interface AggregatedStatus {
  satellites: Record<string, SatelliteStatus>;
  all_ok: boolean;
  last_update: string;
}

// UI Settings and Preferences
export type ViewDensity = 'compact' | 'comfortable' | 'detailed';
export type Theme = 'dark' | 'light';
export type SortBy = 'name' | 'status' | 'health';

export interface FilterSettings {
  search: string;
  statusFilter: 'all' | 'ok' | 'warning' | 'error';
  showOnlyProblems: boolean;
}

export interface UserPreferences {
  theme: Theme;
  density: ViewDensity;
  colorBlindMode: boolean;
  pinnedSatellites: string[];
  collapsedSatellites: string[];
  sortBy: SortBy;
}

// Statistics and metrics
export interface SatelliteStats {
  totalChecks: number;
  okCount: number;
  warningCount: number;
  errorCount: number;
  healthPercentage: number;
}
