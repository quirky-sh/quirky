import { CheckCircle, AlertTriangle, XCircle, Square, Triangle, X } from 'lucide-react';
import { HealthResult, HealthStatus, ViewDensity } from '../types';
import CopyButton from './CopyButton';
import JSONViewer from './JSONViewer';

interface CheckItemProps {
  name: string;
  result: HealthResult;
  density?: ViewDensity;
  colorBlindMode?: boolean;
}

const statusConfig: Record<
  HealthStatus,
  {
    icon: React.ComponentType<{ className?: string }>;
    patternIcon: React.ComponentType<{ className?: string }>;
    color: string;
    bg: string;
    ring: string;
  }
> = {
  ok: {
    icon: CheckCircle,
    patternIcon: Square,
    color: 'text-green-400',
    bg: 'bg-green-500/5',
    ring: 'ring-1 ring-green-500/20',
  },
  warning: {
    icon: AlertTriangle,
    patternIcon: Triangle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/5',
    ring: 'ring-1 ring-yellow-500/20',
  },
  error: {
    icon: XCircle,
    patternIcon: X,
    color: 'text-red-400',
    bg: 'bg-red-500/5',
    ring: 'ring-1 ring-red-500/20',
  },
};

export default function CheckItem({
  name,
  result,
  density = 'comfortable',
  colorBlindMode = false,
}: CheckItemProps) {
  const config = statusConfig[result.status];
  const Icon = config.icon;
  const PatternIcon = config.patternIcon;

  const paddingClass = density === 'compact' ? 'p-2' : density === 'detailed' ? 'p-4' : 'p-3';
  const iconSize = density === 'compact' ? 'w-3.5 h-3.5' : density === 'detailed' ? 'w-5 h-5' : 'w-4 h-4';
  const textSize = density === 'compact' ? 'text-xs' : density === 'detailed' ? 'text-base' : 'text-sm';
  const messageSize = density === 'compact' ? 'text-[10px]' : density === 'detailed' ? 'text-sm' : 'text-xs';

  return (
    <div
      className={`rounded-lg ${paddingClass} ${config.bg} ${config.ring} transition-colors hover:bg-opacity-80 group`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className={`${config.color} flex-shrink-0 flex items-center`}>
            <Icon className={iconSize} />
            {colorBlindMode && <PatternIcon className={`${iconSize} ml-0.5 opacity-50`} />}
          </span>
          <h4 className={`font-medium text-white ${textSize} truncate`}>{name}</h4>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <span
            className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${config.color} ${config.bg} ${config.ring}`}
          >
            {result.status}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-2 mt-1.5 ml-6">
        <p className={`${messageSize} text-gray-400 flex-1`}>{result.message}</p>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton text={result.message} size="sm" />
        </div>
      </div>

      <JSONViewer data={result.data} compact={density === 'compact'} />
    </div>
  );
}

