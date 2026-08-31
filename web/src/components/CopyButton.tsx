import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface CopyButtonProps {
  text: string;
  size?: 'sm' | 'md';
}

export default function CopyButton({ text, size = 'md' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const sizeClasses = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
  const buttonClasses = size === 'sm'
    ? 'p-1 text-[10px]'
    : 'p-1.5 text-xs';

  return (
    <button
      onClick={handleCopy}
      className={`${buttonClasses} rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-gray-200`}
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className={`${sizeClasses} text-green-400`} />
      ) : (
        <Copy className={sizeClasses} />
      )}
    </button>
  );
}
