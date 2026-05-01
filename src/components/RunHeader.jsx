import { useState, useEffect } from 'react';

const STATUS_CONFIG = {
  running: {
    label: 'Running',
    badge: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
    dot: 'bg-blue-400 animate-pulse',
  },
  complete: {
    label: 'Complete',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    dot: 'bg-emerald-400',
  },
  failed: {
    label: 'Failed',
    badge: 'bg-red-500/15 text-red-400 border-red-500/25',
    dot: 'bg-red-400',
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
    <div className="bg-slate-900/80 border border-slate-700/50 rounded-xl p-5 backdrop-blur-sm animate-slide-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        {/* Query */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
            Research Query
          </p>
          <h2 className="text-base font-semibold text-slate-100 leading-snug">
            {run.query}
          </h2>
        </div>

        {/* Status + Timer */}
        <div className="flex items-center gap-3 shrink-0">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${status.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
          <span className="text-sm text-slate-400 font-mono tabular-nums min-w-[4rem] text-right">
            {formatElapsed(elapsed)}
          </span>
        </div>
      </div>
    </div>
  );
}
