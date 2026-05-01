export default function FinalOutput({ output }) {
  if (!output) return null;

  return (
    <div className="animate-slide-up pt-4">
      <h3 className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest pl-1 mb-3">
        Final Output
      </h3>

      <div className="bg-white dark:bg-zinc-900 border border-emerald-200 dark:border-emerald-500/30 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
        {/* Summary */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center border border-emerald-100 dark:border-emerald-500/20">
              <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <h4 className="text-base font-semibold text-zinc-900 dark:text-emerald-400 tracking-tight">Research Summary</h4>
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {output.summary}
          </p>
        </div>

        {/* Citations */}
        {output.citations && output.citations.length > 0 && (
          <div className="border-t border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 bg-zinc-50 dark:bg-zinc-900/50">
            <h4 className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-4">
              Sources ({output.citations.length})
            </h4>
            <ol className="space-y-3">
              {output.citations.map((cite) => (
                <li key={cite.id} className="flex items-start gap-3 text-sm">
                  <span className="shrink-0 w-6 h-6 rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 flex items-center justify-center text-[11px] font-mono font-medium shadow-sm dark:shadow-none">
                    {cite.id}
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-300 leading-relaxed pt-0.5">{cite.text}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
