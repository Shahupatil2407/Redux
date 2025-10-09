import { createListenerMiddleware } from "@reduxjs/toolkit";

// Logger middleware using RTK listener
export const loggerMiddleware = createListenerMiddleware();

loggerMiddleware.startListening({
  predicate: () => true, // Listen to all actions
  effect: (action, listenerApi) => {
    console.log("🔥 Action dispatched:", action.type);
    console.log("📦 Payload:", action.payload);
    console.log("🏪 Current state:", listenerApi.getState());
  },
});

// Performance monitoring middleware
export const performanceMiddleware = createListenerMiddleware();

performanceMiddleware.startListening({
  predicate: () => true,
  effect: (action, listenerApi) => {
    const start = performance.now();

    // Let the action complete
    queueMicrotask(() => {
      const duration = performance.now() - start;
      if (duration > 5) {
        console.warn(
          `⚠️ Slow action: ${action.type} took ${duration.toFixed(2)}ms`
        );
      }
    });
  },
});

// Counter persistence middleware
export const counterPersistMiddleware = createListenerMiddleware();

counterPersistMiddleware.startListening({
  predicate: (action) => action.type.startsWith("counter/"),
  effect: (action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("counterValue", JSON.stringify(state.counter.value));
    console.log("💾 Counter persisted to localStorage");
  },
});
