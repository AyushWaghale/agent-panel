export default function FinalOutput({ output }) {
  if (!output) return null;

  return (
    <div className="animate-slide-up">
      <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
        Final Output
      </h3>

      <div className="bg-gradient-to-br from-emerald-500/5 to-blue-500/5 border border-emerald-500/20 rounded-xl overflow-hidden">
        {/* Summary */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-md bg-emerald-500/15 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-emerald-400">Research Summary</h4>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {output.summary}
          </p>
        </div>

        {/* Citations */}
        {output.citations && output.citations.length > 0 && (
          <div className="border-t border-slate-700/40 p-5 bg-slate-900/30">
            <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
              Sources ({output.citations.length})
            </h4>
            <ol className="space-y-2">
              {output.citations.map((cite) => (
                <li key={cite.id} className="flex items-start gap-2.5 text-sm">
                  <span className="shrink-0 w-5 h-5 rounded bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-mono">
                    {cite.id}
                  </span>
                  <span className="text-slate-400 leading-relaxed">{cite.text}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
