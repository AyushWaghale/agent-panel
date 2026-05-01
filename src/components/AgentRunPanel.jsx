import RunHeader from './RunHeader';
import TaskList from './TaskList';
import FinalOutput from './FinalOutput';
import EmptyState from './EmptyState';

export default function AgentRunPanel({ run, tasks, taskOrder, finalOutput }) {
  if (!run) {
    return (
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden">
      {/* Panel chrome */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-800 bg-slate-900/60">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-700" />
          <div className="w-3 h-3 rounded-full bg-slate-700" />
          <div className="w-3 h-3 rounded-full bg-slate-700" />
        </div>
        <span className="text-xs text-slate-500 font-mono ml-2">agent-run-panel</span>
      </div>

      {/* Scrollable content */}
      <div className="overflow-y-auto max-h-[calc(100vh-260px)] p-5 space-y-6">
        <RunHeader run={run} />
        <TaskList tasks={tasks} taskOrder={taskOrder} />
        {finalOutput && <FinalOutput output={finalOutput} />}
      </div>
    </div>
  );
}
