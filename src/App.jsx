import { useState } from 'react';
import { useAgentRun } from './hooks/useAgentRun';
import AgentRunPanel from './components/AgentRunPanel';
import { successFixture, errorFixture } from './mock/fixtures/index';

const FIXTURES = [
  {
    id: 'success',
    label: 'Success Flow',
    description: 'Full pipeline with parallel search, cancellation & synthesis',
    fixture: successFixture,
    accent: 'border-emerald-500/30 hover:border-emerald-500/50 text-emerald-400',
    activeBg: 'bg-emerald-500/10 border-emerald-500/40',
    dotColor: 'bg-emerald-400',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    id: 'error',
    label: 'Error Flow',
    description: 'Pipeline with task failure, retry & recovery',
    fixture: errorFixture,
    accent: 'border-amber-500/30 hover:border-amber-500/50 text-amber-400',
    activeBg: 'bg-amber-500/10 border-amber-500/40',
    dotColor: 'bg-amber-400',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
];

export default function App() {
  const [activeFixtureId, setActiveFixtureId] = useState(null);
  const { run, tasks, taskOrder, finalOutput, startRun, resetState } = useAgentRun();

  function handleSelectFixture(fixtureConfig) {
    setActiveFixtureId(fixtureConfig.id);
    startRun(fixtureConfig.fixture);
  }

  function handleReset() {
    setActiveFixtureId(null);
    resetState();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* ── Header ── */}
      <header className="border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-100 leading-none">Agent Run Panel</h1>
              <p className="text-xs text-slate-500 mt-0.5">Multi-agent pipeline visualizer</p>
            </div>
          </div>

          {run && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors px-3 py-1.5 border border-slate-700 hover:border-slate-600 rounded-lg"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
              Clear
            </button>
          )}
        </div>
      </header>

      {/* ── Main ── */}
      <main className="max-w-4xl mx-auto px-6 py-6 space-y-6">

        {/* Fixture selector */}
        <section>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
            Choose a scenario
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FIXTURES.map((f) => {
              const isActive = activeFixtureId === f.id;
              return (
                <button
                  key={f.id}
                  id={`fixture-${f.id}`}
                  onClick={() => handleSelectFixture(f)}
                  className={`text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer group ${
                    isActive
                      ? f.activeBg
                      : `bg-slate-900/40 border-slate-700/50 hover:bg-slate-800/40 hover:border-slate-600/50`
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`shrink-0 mt-0.5 ${f.accent}`}>{f.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${isActive ? f.accent.split(' ')[2] : 'text-slate-200'}`}>
                          {f.label}
                        </span>
                        {isActive && (
                          <span className={`w-1.5 h-1.5 rounded-full ${f.dotColor} animate-pulse`} />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Panel */}
        <section>
          <AgentRunPanel
            run={run}
            tasks={tasks}
            taskOrder={taskOrder}
            finalOutput={finalOutput}
          />
        </section>
      </main>
    </div>
  );
}
