import { useEffect, useRef } from 'react';
import RunHeader from './RunHeader';
import TaskList from './TaskList';
import FinalOutput from './FinalOutput';
import EmptyState from './EmptyState';

export default function AgentRunPanel({ run, tasks, taskOrder, finalOutput }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom whenever tasks or finalOutput update during an active run
  useEffect(() => {
    if (run && (run.status === 'running' || run.status === 'complete' || run.status === 'failed')) {
      // Small timeout ensures DOM is updated before scrolling
      const timeoutId = setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 50);
      return () => clearTimeout(timeoutId);
    }
  }, [tasks, finalOutput, run?.status]);

  if (!run) return <EmptyState />;

  return (
    <div className="space-y-5 animate-fade-in pb-8">
      <RunHeader run={run} />
      <TaskList tasks={tasks} taskOrder={taskOrder} />
      {finalOutput && <FinalOutput output={finalOutput} />}
      
      {/* Invisible element to act as scroll target */}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
