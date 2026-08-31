import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import CopyButton from './CopyButton';

interface JSONViewerProps {
  data: any;
  compact?: boolean;
}

export default function JSONViewer({ data, compact = false }: JSONViewerProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  const jsonString = JSON.stringify(data, null, 2);

  return (
    <details
      className={`${compact ? 'mt-1 ml-4' : 'mt-2 ml-6'}`}
      open={isExpanded}
      onToggle={(e) => setIsExpanded((e.target as HTMLDetailsElement).open)}
    >
      <summary className={`${compact ? 'text-[10px]' : 'text-xs'} text-gray-500 cursor-pointer hover:text-gray-400 select-none flex items-center gap-1`}>
        {isExpanded ? (
          <ChevronDown className="w-3 h-3" />
        ) : (
          <ChevronRight className="w-3 h-3" />
        )}
        <span>details</span>
      </summary>
      <div className="mt-1.5 relative group">
        <div className="absolute right-1 top-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton text={jsonString} size="sm" />
        </div>
        <pre className={`${compact ? 'text-[9px]' : 'text-[10px]'} bg-black/30 p-2 rounded overflow-x-auto text-gray-400 leading-relaxed font-mono`}>
          <SyntaxHighlightedJSON data={data} />
        </pre>
      </div>
    </details>
  );
}

function SyntaxHighlightedJSON({ data }: { data: any }) {
  const jsonString = JSON.stringify(data, null, 2);

  // Simple syntax highlighting
  const highlighted = jsonString
    .replace(/"([^"]+)":/g, '<span class="text-blue-400">"$1"</span>:')
    .replace(/: "([^"]*)"/g, ': <span class="text-green-400">"$1"</span>')
    .replace(/: (\d+\.?\d*)/g, ': <span class="text-yellow-400">$1</span>')
    .replace(/: (true|false)/g, ': <span class="text-purple-400">$1</span>')
    .replace(/: null/g, ': <span class="text-gray-500">null</span>');

  return <div dangerouslySetInnerHTML={{ __html: highlighted }} />;
}
