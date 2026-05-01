import { useState, useEffect } from 'react';
import { useAgentRun } from './hooks/useAgentRun';
import AgentRunPanel from './components/AgentRunPanel';
import { successFixture, errorFixture } from './mock/fixtures/index';

const FIXTURES = [
  {
    id: 'success',
    label: 'Success flow',
    description: 'Parallel search, cancellation, synthesis',
    fixture: successFixture,
  },
  {
    id: 'error',
    label: 'Error flow',
    description: 'Task failure, retry, recovery',
    fixture: errorFixture,
  },
];

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [activeId, setActiveId] = useState(null);
  const { run, tasks, taskOrder, finalOutput, startRun, resetState } = useAgentRun();

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  function handleFixture(f) {
    setActiveId(f.id);
    startRun(f.fixture);
  }

  function handleClear() {
    setActiveId(null);
    resetState();
  }

  return (
    <div className={theme}>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-200">

        {/* ── Header ── */}
        <header className="border-b border-zinc-200 dark:border-zinc-800/70 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-md bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-zinc-50 dark:text-zinc-900" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-sm font-medium tracking-tight">Agent Run Panel</span>
            </div>

            <div className="flex items-center gap-2">
              {run && (
                <button
                  onClick={handleClear}
                  className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors px-2.5 py-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                id="theme-toggle"
                onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
                className="w-8 h-8 flex items-center justify-center rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
        </header>

        {/* ── Main ── */}
        <main className="max-w-3xl mx-auto px-5 py-8 space-y-6">

          {/* Fixture selector */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Scenario</span>
            <div className="flex gap-2">
              {FIXTURES.map(f => {
                const isActive = activeId === f.id;
                return (
                  <button
                    key={f.id}
                    id={`fixture-${f.id}`}
                    onClick={() => handleFixture(f)}
                    className={`group flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'border-zinc-800 dark:border-zinc-200 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600 animate-pulse" />
                    )}
                    <span className="font-medium">{f.label}</span>
                  </button>
                );
              })}
            </div>
            {activeId && (
              <span className="text-xs text-zinc-400 dark:text-zinc-600">
                {FIXTURES.find(f => f.id === activeId)?.description}
              </span>
            )}
          </div>

          {/* Panel */}
          <AgentRunPanel
            run={run}
            tasks={tasks}
            taskOrder={taskOrder}
            finalOutput={finalOutput}
          />
        </main>
      </div>
    </div>
  );
}
