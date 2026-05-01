import { useState } from 'react';

// ── Status styling ──
const STATUS_STYLES = {
  running: {
    border: 'border-blue-200 dark:border-blue-500/20',
    bg: 'bg-white dark:bg-zinc-900',
    badge: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
    icon: (
      <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
  complete: {
    border: 'border-emerald-200 dark:border-emerald-500/20',
    bg: 'bg-emerald-50/30 dark:bg-emerald-950/10',
    badge: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    ),
  },
  failed: {
    border: 'border-red-200 dark:border-red-500/20',
    bg: 'bg-red-50/30 dark:bg-red-950/10',
    badge: 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400',
    icon: (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
      </svg>
    ),
  },
  retrying: {
    border: 'border-amber-200 dark:border-amber-500/20',
    bg: 'bg-amber-50/30 dark:bg-amber-950/10',
    badge: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
    icon: (
      <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
  cancelled: {
    border: 'border-zinc-200 dark:border-zinc-800',
    bg: 'bg-zinc-50 dark:bg-zinc-900',
    badge: 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400',
    icon: (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
      </svg>
    ),
  },
  pending: {
    border: 'border-zinc-200 dark:border-zinc-800',
    bg: 'bg-white dark:bg-zinc-900',
    badge: 'bg-zinc-50 dark:bg-zinc-800/50 text-zinc-400 dark:text-zinc-500',
    icon: (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
};

function StatusBadge({ status, cancelReason }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
  const label =
    status === 'cancelled' && cancelReason === 'sufficient_data'
      ? 'Skipped'
      : status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] uppercase tracking-wider font-semibold ${style.badge}`}>
      {style.icon}
      {label}
    </span>
  );
}

function ToolCallChip({ tool }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-mono shadow-sm dark:shadow-none">
      <svg className="w-3 h-3 text-zinc-400 dark:text-zinc-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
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
    <div className="mt-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer"
      >
        <svg
          className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
          fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
        <span>
          {isOpen ? 'Hide' : 'Show'} agent thoughts ({thoughts.length})
        </span>
      </button>

      {isOpen && (
        <div className="mt-2.5 space-y-2 animate-fade-in pl-5 border-l-2 border-zinc-200 dark:border-zinc-800">
          {thoughts.map((thought, i) => (
            <p key={i} className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {thought}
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
        <div className="mt-4 flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500 font-medium tracking-widest uppercase">
          <span className="blink-1">●</span>
          <span className="blink-2">●</span>
          <span className="blink-3">●</span>
          <span className="ml-2">Processing</span>
        </div>
      );
    }
    return null;
  }

  const latestOutput = outputs[outputs.length - 1];

  return (
    <div className="mt-4">
      <div
        className={`text-sm leading-relaxed rounded-lg p-3.5 ${
          latestOutput.is_final
            ? 'bg-zinc-50 dark:bg-zinc-800/50 text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/50'
            : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-dashed border-zinc-300 dark:border-zinc-700'
        }`}
      >
        {!latestOutput.is_final && (
          <span className="inline-block text-[10px] bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-1.5 py-0.5 rounded mr-2 uppercase tracking-wider font-bold align-text-bottom">
            Partial
          </span>
        )}
        {latestOutput.content}
      </div>
    </div>
  );
}

function DependencyBadges({ dependsOn, allTasks }) {
  if (!dependsOn || dependsOn.length === 0) return null;

  return (
    <div className="flex items-center gap-2 mt-2.5 flex-wrap">
      <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">Depends on</span>
      {dependsOn.map((depId) => {
        const depTask = allTasks[depId];
        const label = depTask ? depTask.label : depId;
        const isComplete = depTask?.status === 'complete';
        return (
          <span
            key={depId}
            className={`text-xs px-2 py-0.5 rounded-md border flex items-center gap-1 ${
              isComplete
                ? 'border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50'
            }`}
          >
            {isComplete && (
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            )}
            {label}
          </span>
        );
      })}
    </div>
  );
}

function RetryBanner({ retryCount }) {
  if (!retryCount || retryCount === 0) return null;

  return (
    <div className="mt-3 flex items-center gap-2 text-xs px-3 py-2 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg text-amber-700 dark:text-amber-400 font-medium">
      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
      </svg>
      <span>Retry attempt #{retryCount}</span>
    </div>
  );
}

function ErrorBanner({ error }) {
  if (!error) return null;

  return (
    <div className="mt-3 flex items-start gap-2 text-sm px-3.5 py-2.5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-lg text-red-700 dark:text-red-400">
      <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
      <span className="leading-snug">{error}</span>
    </div>
  );
}

export default function TaskItem({ task, allTasks }) {
  const style = STATUS_STYLES[task.status] || STATUS_STYLES.pending;

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 transition-all duration-200 animate-slide-up shadow-sm dark:shadow-none ${style.border} ${style.bg}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap mb-1">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{task.label}</h3>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md">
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
        <div className="mt-3 flex items-center gap-2 flex-wrap">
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
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 italic">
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
