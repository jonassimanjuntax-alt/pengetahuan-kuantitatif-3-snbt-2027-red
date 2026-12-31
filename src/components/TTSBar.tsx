import React from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import type { TTSStatus } from '../hooks/useTTS';

interface TTSButtonProps {
  label: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  ariaLabel?: string;
}

export const TTSActionButton: React.FC<TTSButtonProps> = ({
  label,
  active,
  disabled,
  onClick,
  ariaLabel,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    aria-label={ariaLabel || label}
    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
      active
        ? 'bg-cyan-600 text-white shadow-sm'
        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200/80'
    }`}
  >
    <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    <span>{label}</span>
  </button>
);

interface TTSControlClusterProps {
  supported: boolean;
  status: TTSStatus;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export const TTSControlCluster: React.FC<TTSControlClusterProps> = ({
  supported,
  status,
  onPause,
  onResume,
  onStop,
}) => {
  if (!supported || status === 'idle') return null;

  return (
    <div className="inline-flex items-center gap-1.5 pl-2 border-l border-slate-200">
      {status === 'speaking' ? (
        <button
          type="button"
          onClick={onPause}
          aria-label="Jeda narator"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>JEDA</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onResume}
          aria-label="Lanjutkan narator"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>LANJUTKAN</span>
        </button>
      )}
      <button
        type="button"
        onClick={onStop}
        aria-label="Hentikan narator"
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        <Square className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>HENTIKAN</span>
      </button>
    </div>
  );
};
