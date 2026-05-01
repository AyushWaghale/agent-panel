/**
 * MockEventEmitter - Replays a fixture's events with realistic timing.
 * Each event in the fixture has a `delay` (ms from start) and is fired via setTimeout.
 */
export class MockEventEmitter {
  constructor(fixture) {
    this.fixture = fixture;
    this.listeners = new Map();
    this.timers = [];
    this.isRunning = false;
  }

  /** Subscribe to an event type. Returns an unsubscribe function. */
  on(eventType, callback) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    this.listeners.get(eventType).push(callback);

    return () => {
      const cbs = this.listeners.get(eventType);
      if (cbs) {
        const idx = cbs.indexOf(callback);
        if (idx > -1) cbs.splice(idx, 1);
      }
    };
  }

  /** Emit an event to all registered listeners. */
  emit(eventType, data) {
    const cbs = this.listeners.get(eventType) || [];
    cbs.forEach((cb) => cb(data));

    // Wildcard listeners receive (eventType, data)
    const wildcardCbs = this.listeners.get('*') || [];
    wildcardCbs.forEach((cb) => cb(eventType, data));
  }

  /** Begin replaying the fixture events. */
  start() {
    if (this.isRunning) return;
    this.isRunning = true;

    this.fixture.events.forEach((event) => {
      const timer = setTimeout(() => {
        if (this.isRunning) {
          this.emit(event.type, event.data);
        }
      }, event.delay);
      this.timers.push(timer);
    });
  }

  /** Stop all pending events. */
  stop() {
    this.isRunning = false;
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  /** Stop and remove all listeners. */
  reset() {
    this.stop();
    this.listeners.clear();
  }
}
