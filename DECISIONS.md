# DECISIONS.md — Agent Run Panel

Design and architecture decisions made during implementation.

---

## 1. Visual Design: Dark Theme with Muted Accents

**Decision:** Dark slate background (`#0f172a`) with colour-coded task states rather than a light theme.

**Rationale:** Analysts monitoring live pipelines typically work in low-light environments or on dashboards displayed on large monitors. High contrast dark UIs reduce eye strain during extended use. Muted accent colours (not saturated primaries) prevent the eye being pulled to every card — attention should go to *running* and *failed* states, which use the brightest accents.

---

## 2. Status Colour Vocabulary

| State | Colour | Why |
|-------|--------|-----|
| running | Blue (pulsing dot) | Familiar "active" convention |
| complete | Emerald green | Universally understood as success |
| failed | Red | Standard error signal |
| retrying | Amber | Caution / in-progress recovery (not red — not fatal yet) |
| cancelled | Slate (neutral) | Deliberate non-alarm: cancellation via `sufficient_data` is *expected* behaviour |

**Rationale for cancellation neutrality:** A non-technical analyst should not be alarmed when a task is cancelled because sufficient data was already gathered. Using grey + a plain "Skipped" label (instead of "Cancelled") makes the intent legible without explanation.

---

## 3. Parallel Group Visual Treatment

**Decision:** A vertical left accent bar (`border-l-2`) groups parallel tasks, with a small "Parallel Group" label + group name chip above.

**Rationale:** Rather than a complex grid layout that changes shape during animation, a simple bordered indentation:
- Works cleanly at any number of parallel tasks
- Is unambiguous even on narrow viewports
- Does not distract from the individual task content

---

## 4. Agent Thoughts: Collapsible by Default

**Decision:** Agent thoughts are hidden behind a disclosure toggle.

**Rationale:** Thoughts are useful for debugging, but are internal agent reasoning — not the primary information an analyst needs. Showing them by default would increase visual noise for every task. The toggle is accessible and labelled with a count so users know something is there without being forced to read it.

---

## 5. Partial Outputs: Inline Streaming Indicator

**Decision:** Partial (`is_final: false`) outputs render inside the task card with a "PARTIAL ›" label and a dashed border. The final output replaces previous partials.

**Rationale:**
- A typing indicator alone (dots) gives no information — showing the actual intermediate text is more informative.
- Replacing instead of appending keeps the card height predictable and avoids long walls of text.
- The dashed border signals "not done yet" without being alarming.

---

## 6. Dependencies: Inline Badges (not a Graph)

**Decision:** `depends_on` is rendered as small inline badges on each task card rather than a DAG visualisation.

**Rationale:** A proper DAG adds significant layout complexity and libraries. For a non-technical analyst, knowing that "Synthesize Findings depends on: ✓ Search Academic Papers, ✓ Search News" is more legible than a visual graph. The green `✓` checkmark badge updates in real time as dependencies complete.

---

## 7. Retry Flow Visibility

**Decision:** When a task retries, a persistent amber "Retry attempt #N" banner stays on the card through the retry cycle.

**Rationale:** The failed → retrying → running state transitions happen quickly. A persistent banner ensures the analyst can always see that a task previously failed and is on retry N, even if they look at the panel mid-retry.

---

## 8. Final Output: Separate Prominent Section

**Decision:** Final output appears as its own section below the task list, not inside any task card.

**Rationale:** The final research output is the *deliverable* — the whole reason the pipeline ran. Nesting it inside a task card would bury it. A dedicated section with a green gradient border gives it appropriate prominence and makes it easy to scroll to.

---

## 9. MockEventEmitter: `delay`-based replay

**Decision:** Each fixture event carries an absolute `delay` (ms from run start). The emitter schedules all events upfront with `setTimeout`.

**Rationale:**
- Simple to reason about — each event's timing is explicit in the fixture.
- Avoids chained promises or generator complexity.
- Easy to control pacing by editing a single number per event.
- `stop()` cancels all pending timers cleanly, making re-run and reset reliable.

---

## 10. State Management: Single Custom Hook

**Decision:** All run/task/output state lives in `useAgentRun`, a single custom hook using `useState`. No external state library.

**Rationale:** The state shape is straightforward — a flat map of tasks keyed by ID, with an ordered ID array. `useReducer` or Zustand would add ceremony without benefit at this scale. The hook's event subscriptions are set up once per run, making the data flow easy to trace.
