import { useState, useEffect } from 'react';

const STATUS_CONFIG = {
  running: {
    label: 'Running',
    badge: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20',
    dot: 'bg-blue-500 dark:bg-blue-400 animate-pulse',
  },
  complete: {
    label: 'Complete',
    badge: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  failed: {
    label: 'Failed',
    badge: 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/20',
    dot: 'bg-red-500 dark:bg-red-400',
  },
};

function formatElapsed(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((ms % 1000) / 100);

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}.${tenths}s`;
}

export default function RunHeader({ run }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!run) return;

    if (run.endTime) {
      setElapsed(run.endTime - run.startTime);
      return;
    }

    if (run.status !== 'running') return;

    const interval = setInterval(() => {
      setElapsed(Date.now() - run.startTime);
    }, 100);

    return () => clearInterval(interval);
  }, [run?.status, run?.startTime, run?.endTime]);

  if (!run) return null;

  const status = STATUS_CONFIG[run.status] || STATUS_CONFIG.running;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm dark:shadow-none animate-slide-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        {/* Query */}
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1.5">
            Research Query
          </p>
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
            {run.query}
          </h2>
        </div>

        {/* Status + Timer */}
        <div className="flex items-center gap-4 shrink-0">
          <span
            className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border ${status.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono tabular-nums min-w-[4rem] text-right">
            {formatElapsed(elapsed)}
          </span>
        </div>
      </div>
    </div>
  );
}
