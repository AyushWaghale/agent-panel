export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mb-5">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 dark:text-zinc-600">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">No active run</p>
      <p className="text-xs text-zinc-400 dark:text-zinc-600 max-w-xs leading-relaxed">
        Select a scenario above to start streaming a pipeline run.
      </p>
    </div>
  );
}
