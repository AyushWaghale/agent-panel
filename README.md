# Agent Run Panel

A React + Tailwind CSS application that visualises a real-time multi-agent research pipeline using a mock event stream.

---

## Setup

### Prerequisites
- Node.js ≥ 18

### Install & Run

```bash
cd agent-panel
npm install
npm run dev
```

The app will be available at **http://localhost:5173**.

---

## Project Structure

```
agent-panel/
├── public/
├── src/
│   ├── components/
│   │   ├── AgentRunPanel.jsx   # Top-level panel container
│   │   ├── RunHeader.jsx       # Query, status badge, elapsed timer
│   │   ├── TaskList.jsx        # Renders tasks; groups parallel tasks
│   │   ├── TaskItem.jsx        # Individual task card (all states)
│   │   ├── FinalOutput.jsx     # Summary + citations display
│   │   └── EmptyState.jsx      # Shown when no run is active
│   ├── hooks/
│   │   └── useAgentRun.js      # State manager — subscribes to emitter events
│   ├── mock/
│   │   ├── EventEmitter.js     # Replays fixture events with setTimeout
│   │   └── fixtures/
│   │       ├── successFlow.js  # Success pipeline fixture
│   │       ├── errorFlow.js    # Error/retry fixture
│   │       └── index.js        # Barrel export
│   ├── App.jsx                 # Root: fixture selector + panel
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind v4 + custom utilities
├── index.html
├── vite.config.js
├── README.md
└── DECISIONS.md
```

---

## Switching Fixtures

Click one of the two scenario cards at the top of the page:

| Card | What it demonstrates |
|------|---------------------|
| **Success Flow** | Full pipeline: parse → 3 parallel searches (one cancelled with `sufficient_data`) → synthesis with streaming outputs → citations |
| **Error Flow** | Failed task → automatic retry → recovery → synthesis |

To restart the same fixture, simply click its card again.

---

## Adding Your Own Fixture

1. Create `src/mock/fixtures/myFixture.js` following the structure below.
2. Export it from `src/mock/fixtures/index.js`.
3. Add an entry to the `FIXTURES` array in `src/App.jsx`.

### Fixture shape

```js
export const myFixture = {
  metadata: { name: '...', description: '...' },
  events: [
    { type: 'run:start',      delay: 0,    data: { id, query } },
    { type: 'task:start',     delay: 500,  data: { id, label, agent, parallel_group?, depends_on? } },
    { type: 'task:thought',   delay: 800,  data: { taskId, content } },
    { type: 'task:tool_call', delay: 1000, data: { taskId, name, args } },
    { type: 'task:output',    delay: 1500, data: { taskId, content, is_final: false } },
    { type: 'task:output',    delay: 2000, data: { taskId, content, is_final: true } },
    { type: 'task:complete',  delay: 2100, data: { taskId } },
    { type: 'task:failed',    delay: 2100, data: { taskId, error } },
    { type: 'task:retry',     delay: 2500, data: { taskId, reason } },
    { type: 'task:cancelled', delay: 2100, data: { taskId, reason: 'sufficient_data' } },
    { type: 'run:complete',   delay: 3000, data: { output: { summary, citations } } },
  ],
};
```

All `delay` values are **milliseconds from run start**.

---

## Tech Stack

- **React 19** (functional components + hooks)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Vite 8**
- No UI component libraries
- No backend
