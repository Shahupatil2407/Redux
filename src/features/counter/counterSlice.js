import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "reselect";

const initialState = {
  value: 0,
  history: [],
  futureHistory: [],
  step: 1,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.history.push(state.value);
      state.value += state.step;
      state.futureHistory = [];
    },
    decrement: (state) => {
      state.history.push(state.value);
      state.value -= state.step;
      state.futureHistory = [];
    },
    incrementByAmount: (state, action) => {
      state.history.push(state.value);
      state.value += action.payload;
      state.futureHistory = [];
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
    reset: (state) => {
      state.history.push(state.value);
      state.value = 0;
      state.futureHistory = [];
    },
    undo: (state) => {
      if (state.history.length > 0) {
        state.futureHistory.push(state.value);
        state.value = state.history.pop();
      }
    },
    redo: (state) => {
      if (state.futureHistory.length > 0) {
        state.history.push(state.value);
        state.value = state.futureHistory.pop();
      }
    },
  },
});

export const {
  increment,
  decrement,
  incrementByAmount,
  setStep,
  reset,
  undo,
  redo,
} = counterSlice.actions;

// Basic selectors
export const selectCount = (state) => state.counter.value;
export const selectStep = (state) => state.counter.step;
export const selectHistory = (state) => state.counter.history;
export const selectFutureHistory = (state) => state.counter.futureHistory;

// Memoized selectors using Reselect
export const selectCanUndo = createSelector(
  [selectHistory],
  (history) => history.length > 0
);

export const selectCanRedo = createSelector(
  [selectFutureHistory],
  (futureHistory) => futureHistory.length > 0
);

export const selectCountStatus = createSelector([selectCount], (count) => {
  if (count === 0) return "neutral";
  if (count > 0) return "positive";
  return "negative";
});

export default counterSlice.reducer;
