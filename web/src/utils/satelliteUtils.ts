import { SatelliteStatus, SatelliteStats, FilterSettings, SortBy } from '../types';

export function calculateSatelliteStats(satellite: SatelliteStatus): SatelliteStats {
  const checks = Object.values(satellite.checks);
  const totalChecks = checks.length;

  if (totalChecks === 0) {
    return {
      totalChecks: 0,
      okCount: 0,
      warningCount: 0,
      errorCount: 0,
      healthPercentage: 100,
    };
  }

  const okCount = checks.filter((c) => c.status === 'ok').length;
  const warningCount = checks.filter((c) => c.status === 'warning').length;
  const errorCount = checks.filter((c) => c.status === 'error').length;

  // Health percentage: ok = 100%, warning = 50%, error = 0%
  const healthScore = okCount * 100 + warningCount * 50;
  const healthPercentage = Math.round(healthScore / totalChecks);

  return {
    totalChecks,
    okCount,
    warningCount,
    errorCount,
    healthPercentage,
  };
}

export function filterSatellites(
  satellites: Record<string, SatelliteStatus>,
  filters: FilterSettings
): [string, SatelliteStatus][] {
  const entries = Object.entries(satellites);

  return entries.filter(([name, satellite]) => {
    // Search filter
    if (filters.search && !name.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    // Status filter
    if (filters.statusFilter !== 'all') {
      const checks = Object.values(satellite.checks);
      const hasStatus = checks.some((check) => check.status === filters.statusFilter);
      if (!hasStatus) {
        return false;
      }
    }

    // Problems only filter
    if (filters.showOnlyProblems) {
      const stats = calculateSatelliteStats(satellite);
      if (stats.errorCount === 0 && stats.warningCount === 0 && !satellite.error) {
        return false;
      }
    }

    return true;
  });
}

export function sortSatellites(
  satellites: [string, SatelliteStatus][],
  sortBy: SortBy,
  pinnedSatellites: string[]
): [string, SatelliteStatus][] {
  return [...satellites].sort((a, b) => {
    const [nameA, satA] = a;
    const [nameB, satB] = b;

    // Always sort pinned satellites first
    const aPinned = pinnedSatellites.includes(nameA);
    const bPinned = pinnedSatellites.includes(nameB);

    if (aPinned && !bPinned) return -1;
    if (!aPinned && bPinned) return 1;

    // Then sort by the selected criteria
    switch (sortBy) {
      case 'status': {
        const statsA = calculateSatelliteStats(satA);
        const statsB = calculateSatelliteStats(satB);

        // Errors first, then warnings, then ok
        const scoreA = statsA.errorCount > 0 ? 0 : statsA.warningCount > 0 ? 1 : 2;
        const scoreB = statsB.errorCount > 0 ? 0 : statsB.warningCount > 0 ? 1 : 2;

        if (scoreA !== scoreB) {
          return scoreA - scoreB;
        }

        // If same status, sort by error/warning count (more first)
        if (scoreA === 0) {
          return statsB.errorCount - statsA.errorCount;
        }
        if (scoreA === 1) {
          return statsB.warningCount - statsA.warningCount;
        }

        return nameA.localeCompare(nameB);
      }

      case 'health': {
        const statsA = calculateSatelliteStats(satA);
        const statsB = calculateSatelliteStats(satB);

        // Lower health percentage first
        if (statsA.healthPercentage !== statsB.healthPercentage) {
          return statsA.healthPercentage - statsB.healthPercentage;
        }

        return nameA.localeCompare(nameB);
      }

      case 'name':
      default:
        return nameA.localeCompare(nameB);
    }
  });
}

export function getTotalProblemCount(satellites: Record<string, SatelliteStatus>): number {
  let count = 0;

  Object.values(satellites).forEach((satellite) => {
    if (satellite.error) {
      count++;
    } else {
      const stats = calculateSatelliteStats(satellite);
      count += stats.errorCount + stats.warningCount;
    }
  });

  return count;
}
