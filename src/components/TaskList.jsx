import { useMemo } from 'react';
import TaskItem from './TaskItem';

function groupTasks(taskOrder, tasks) {
  const groups = [];
  const consumed = new Set();

  for (const taskId of taskOrder) {
    if (consumed.has(taskId)) continue;
    consumed.add(taskId);

    const task = tasks[taskId];
    if (!task) continue;

    if (task.parallel_group) {
      const groupTaskIds = taskOrder.filter(
        (id) => tasks[id]?.parallel_group === task.parallel_group,
      );
      groupTaskIds.forEach((id) => consumed.add(id));
      groups.push({
        type: 'parallel',
        group: task.parallel_group,
        taskIds: groupTaskIds,
      });
    } else {
      groups.push({ type: 'single', taskIds: [taskId] });
    }
  }

  return groups;
}

function ParallelGroupWrapper({ groupName, children }) {
  return (
    <div className="relative">
      {/* Group label */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
          Parallel Group
        </span>
        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-700/50">
          {groupName}
        </span>
        <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
      </div>

      {/* Left accent bar + children */}
      <div className="relative pl-5 space-y-4">
        <div className="absolute left-0 top-1 bottom-1 w-px bg-zinc-200 dark:bg-zinc-800" />
        <div className="absolute left-0 top-1 bottom-1 w-px bg-blue-500/50 scale-y-[0.8] origin-top rounded-full" />
        {children}
      </div>
    </div>
  );
}

export default function TaskList({ tasks, taskOrder }) {
  const groups = useMemo(() => groupTasks(taskOrder, tasks), [taskOrder, tasks]);

  if (groups.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest pl-1">
        Tasks
      </h3>

      <div className="space-y-4">
        {groups.map((group) => {
          if (group.type === 'parallel') {
            return (
              <ParallelGroupWrapper key={`pg-${group.group}`} groupName={group.group}>
                {group.taskIds.map((taskId) => (
                  <TaskItem key={taskId} task={tasks[taskId]} allTasks={tasks} />
                ))}
              </ParallelGroupWrapper>
            );
          }

          return (
            <TaskItem
              key={group.taskIds[0]}
              task={tasks[group.taskIds[0]]}
              allTasks={tasks}
            />
          );
        })}
      </div>
    </div>
  );
}
