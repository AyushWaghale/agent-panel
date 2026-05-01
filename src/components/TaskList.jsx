import { useMemo } from 'react';
import TaskItem from './TaskItem';

/**
 * Groups tasks by parallel_group while preserving insertion order.
 * Returns an array of { type: 'single'|'parallel', group?: string, taskIds: string[] }
 */
function groupTasks(taskOrder, tasks) {
  const groups = [];
  const consumed = new Set();

  for (const taskId of taskOrder) {
    if (consumed.has(taskId)) continue;
    consumed.add(taskId);

    const task = tasks[taskId];
    if (!task) continue;

    if (task.parallel_group) {
      // Gather all tasks in this group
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
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          Parallel Group
        </span>
        <span className="text-xs font-mono text-slate-600 bg-slate-800/60 px-2 py-0.5 rounded">
          {groupName}
        </span>
        <div className="flex-1 h-px bg-slate-800" />
      </div>

      {/* Left accent bar + children */}
      <div className="border-l-2 border-blue-500/20 pl-4 space-y-3">
        {children}
      </div>
    </div>
  );
}

export default function TaskList({ tasks, taskOrder }) {
  const groups = useMemo(() => groupTasks(taskOrder, tasks), [taskOrder, tasks]);

  if (groups.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">
        Tasks
      </h3>

      <div className="space-y-4">
        {groups.map((group, idx) => {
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
