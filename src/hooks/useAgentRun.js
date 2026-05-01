import { useState, useCallback, useRef, useEffect } from 'react';
import { MockEventEmitter } from '../mock/EventEmitter';

/**
 * useAgentRun — manages all state for an agent run pipeline.
 * Subscribes to a MockEventEmitter and updates state in response to events.
 */
export function useAgentRun() {
  const [run, setRun] = useState(null);
  const [tasks, setTasks] = useState({});
  const [taskOrder, setTaskOrder] = useState([]);
  const [finalOutput, setFinalOutput] = useState(null);
  const emitterRef = useRef(null);

  const resetState = useCallback(() => {
    setRun(null);
    setTasks({});
    setTaskOrder([]);
    setFinalOutput(null);
  }, []);

  const startRun = useCallback(
    (fixture) => {
      // Tear down any previous run
      if (emitterRef.current) {
        emitterRef.current.reset();
      }
      resetState();

      const emitter = new MockEventEmitter(fixture);
      emitterRef.current = emitter;

      // ── Run-level events ──
      emitter.on('run:start', (data) => {
        setRun({
          id: data.id,
          query: data.query,
          status: 'running',
          startTime: Date.now(),
          endTime: null,
        });
      });

      emitter.on('run:complete', (data) => {
        setRun((prev) => ({
          ...prev,
          status: 'complete',
          endTime: Date.now(),
        }));
        if (data.output) setFinalOutput(data.output);
      });

      emitter.on('run:failed', (data) => {
        setRun((prev) => ({
          ...prev,
          status: 'failed',
          endTime: Date.now(),
          error: data.error,
        }));
      });

      // ── Task-level events ──
      emitter.on('task:start', (data) => {
        setTasks((prev) => ({
          ...prev,
          [data.id]: {
            id: data.id,
            label: data.label,
            agent: data.agent,
            status: 'running',
            parallel_group: data.parallel_group || null,
            depends_on: data.depends_on || [],
            tool_calls: prev[data.id]?.tool_calls || [],
            outputs: prev[data.id]?.outputs || [],
            thoughts: prev[data.id]?.thoughts || [],
            error: null,
            cancel_reason: null,
            retryCount: prev[data.id]?.retryCount || 0,
          },
        }));
        setTaskOrder((prev) =>
          prev.includes(data.id) ? prev : [...prev, data.id],
        );
      });

      emitter.on('task:thought', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return {
            ...prev,
            [data.taskId]: {
              ...task,
              thoughts: [...task.thoughts, data.content],
            },
          };
        });
      });

      emitter.on('task:tool_call', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return {
            ...prev,
            [data.taskId]: {
              ...task,
              tool_calls: [
                ...task.tool_calls,
                { name: data.name, args: data.args },
              ],
            },
          };
        });
      });

      emitter.on('task:output', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          const outputs = data.is_final
            ? [{ content: data.content, is_final: true }]
            : [...task.outputs, { content: data.content, is_final: false }];
          return { ...prev, [data.taskId]: { ...task, outputs } };
        });
      });

      emitter.on('task:complete', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return { ...prev, [data.taskId]: { ...task, status: 'complete' } };
        });
      });

      emitter.on('task:failed', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return {
            ...prev,
            [data.taskId]: { ...task, status: 'failed', error: data.error },
          };
        });
      });

      emitter.on('task:retry', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return {
            ...prev,
            [data.taskId]: {
              ...task,
              status: 'retrying',
              retryCount: (task.retryCount || 0) + 1,
              error: null,
            },
          };
        });
      });

      emitter.on('task:cancelled', (data) => {
        setTasks((prev) => {
          const task = prev[data.taskId];
          if (!task) return prev;
          return {
            ...prev,
            [data.taskId]: {
              ...task,
              status: 'cancelled',
              cancel_reason: data.reason || null,
            },
          };
        });
      });

      emitter.start();
    },
    [resetState],
  );

  const stopRun = useCallback(() => {
    if (emitterRef.current) emitterRef.current.stop();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (emitterRef.current) emitterRef.current.reset();
    };
  }, []);

  return { run, tasks, taskOrder, finalOutput, startRun, stopRun, resetState };
}
