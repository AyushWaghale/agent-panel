import { useState } from 'react';

// ── Status styling ──
const STATUS_STYLES = {
  running: {
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/5',
    badge: 'bg-blue-500/15 text-blue-400',
    icon: '⟳',
    iconClass: 'animate-spin',
  },
  complete: {
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/5',
    badge: 'bg-emerald-500/15 text-emerald-400',
    icon: '✓',
    iconClass: '',
  },
  failed: {
    border: 'border-red-500/30',
    bg: 'bg-red-500/5',
    badge: 'bg-red-500/15 text-red-400',
    icon: '✗',
    iconClass: '',
  },
  retrying: {
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/5',
    badge: 'bg-amber-500/15 text-amber-400',
    icon: '↻',
    iconClass: 'animate-spin',
  },
  cancelled: {
    border: 'border-slate-600/30',
    bg: 'bg-slate-500/5',
    badge: 'bg-slate-500/15 text-slate-400',
    icon: '—',
    iconClass: '',
  },
  pending: {
    border: 'border-slate-700/30',
    bg: 'bg-slate-800/30',
    badge: 'bg-slate-700/30 text-slate-500',
    icon: '○',
    iconClass: '',
  },
};

function StatusBadge({ status, cancelReason }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
  const label =
    status === 'cancelled' && cancelReason === 'sufficient_data'
      ? 'Skipped'
      : status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${style.badge}`}>
      <span className={style.iconClass}>{style.icon}</span>
      {label}
    </span>
  );
}

function ToolCallChip({ tool }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded text-xs font-mono">
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
      </svg>
      {tool.name}
    </span>
  );
}

function ThoughtSection({ thoughts }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!thoughts || thoughts.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-400 transition-colors cursor-pointer"
      >
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
          fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
        <span className="italic">
          {isOpen ? 'Hide' : 'Show'} agent thoughts ({thoughts.length})
        </span>
      </button>

      {isOpen && (
        <div className="mt-2 space-y-1.5 animate-fade-in">
          {thoughts.map((thought, i) => (
            <p key={i} className="text-xs text-slate-500 italic pl-4 border-l-2 border-slate-700/50 leading-relaxed">
              💭 {thought}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function OutputSection({ outputs, status }) {
  if (!outputs || outputs.length === 0) {
    if (status === 'running') {
      return (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
          <span className="typing-dot-1">●</span>
          <span className="typing-dot-2">●</span>
          <span className="typing-dot-3">●</span>
          <span className="ml-1">Processing</span>
        </div>
      );
    }
    return null;
  }

  const latestOutput = outputs[outputs.length - 1];

  return (
    <div className="mt-3">
      <div
        className={`text-sm leading-relaxed rounded-lg p-3 ${
          latestOutput.is_final
            ? 'bg-slate-800/60 text-slate-300 border border-slate-700/40'
            : 'bg-slate-800/30 text-slate-400 border border-dashed border-slate-700/30'
        }`}
      >
        {!latestOutput.is_final && (
          <span className="text-xs text-amber-400/70 font-medium mr-2">PARTIAL ›</span>
        )}
        {latestOutput.content}
      </div>
    </div>
  );
}

function DependencyBadges({ dependsOn, allTasks }) {
  if (!dependsOn || dependsOn.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
      <span className="text-xs text-slate-600">Depends on:</span>
      {dependsOn.map((depId) => {
        const depTask = allTasks[depId];
        const label = depTask ? depTask.label : depId;
        const isComplete = depTask?.status === 'complete';
        return (
          <span
            key={depId}
            className={`text-xs px-2 py-0.5 rounded border ${
              isComplete
                ? 'border-emerald-500/20 text-emerald-400/70 bg-emerald-500/5'
                : 'border-slate-600/30 text-slate-500 bg-slate-800/30'
            }`}
          >
            {isComplete && '✓ '}{label}
          </span>
        );
      })}
    </div>
  );
}

function RetryBanner({ retryCount, error }) {
  if (!retryCount || retryCount === 0) return null;

  return (
    <div className="mt-2 flex items-center gap-2 text-xs px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-md text-amber-400">
      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
      </svg>
      <span>Retry attempt #{retryCount}</span>
    </div>
  );
}

function ErrorBanner({ error }) {
  if (!error) return null;

  return (
    <div className="mt-2 flex items-start gap-2 text-xs px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-md text-red-400">
      <svg className="w-3.5 h-3.5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
      <span>{error}</span>
    </div>
  );
}

export default function TaskItem({ task, allTasks }) {
  const style = STATUS_STYLES[task.status] || STATUS_STYLES.pending;

  return (
    <div
      className={`rounded-lg border p-4 transition-all duration-300 animate-slide-up ${style.border} ${style.bg}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-slate-200">{task.label}</h3>
            <span className="text-xs text-slate-500 font-mono bg-slate-800/60 px-1.5 py-0.5 rounded">
              {task.agent}
            </span>
          </div>
        </div>
        <StatusBadge status={task.status} cancelReason={task.cancel_reason} />
      </div>

      {/* Dependencies */}
      <DependencyBadges dependsOn={task.depends_on} allTasks={allTasks} />

      {/* Tool calls */}
      {task.tool_calls.length > 0 && (
        <div className="mt-2.5 flex items-center gap-2 flex-wrap">
          {task.tool_calls.map((tool, i) => (
            <ToolCallChip key={i} tool={tool} />
          ))}
        </div>
      )}

      {/* Error */}
      <ErrorBanner error={task.error} />

      {/* Retry */}
      <RetryBanner retryCount={task.retryCount} />

      {/* Cancelled reason */}
      {task.status === 'cancelled' && task.cancel_reason && (
        <p className="mt-2 text-xs text-slate-500 italic">
          {task.cancel_reason === 'sufficient_data'
            ? 'Skipped — enough data was collected from other sources.'
            : `Reason: ${task.cancel_reason}`}
        </p>
      )}

      {/* Agent thoughts */}
      <ThoughtSection thoughts={task.thoughts} />

      {/* Output */}
      <OutputSection outputs={task.outputs} status={task.status} />
    </div>
  );
}
