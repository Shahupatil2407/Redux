import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createSelector } from "reselect";

// Simulated async fetch
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  // simulate network delay
  await new Promise((r) => setTimeout(r, 500));
  return [
    { id: 1, text: "Learn Redux Toolkit", completed: false, priority: "high" },
    { id: 2, text: "Build a sample app", completed: true, priority: "medium" },
    { id: 3, text: "Master RTK Query", completed: false, priority: "high" },
  ];
});

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    filter: "all", // all, active, completed
    searchTerm: "",
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.text = text;
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setPriority: (state, action) => {
      const { id, priority } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.priority = priority;
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((t) => !t.completed);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  addTodo,
  editTodo,
  toggleTodo,
  deleteTodo,
  setFilter,
  setSearchTerm,
  setPriority,
  clearCompleted,
} = todosSlice.actions;

// Basic selectors
export const selectTodos = (state) => state.todos.items;
export const selectTodosStatus = (state) => state.todos.status;
export const selectFilter = (state) => state.todos.filter;
export const selectSearchTerm = (state) => state.todos.searchTerm;

// Memoized selectors with Reselect
export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter, selectSearchTerm],
  (todos, filter, searchTerm) => {
    let filtered = todos;

    // Apply filter
    if (filter === "active") {
      filtered = filtered.filter((t) => !t.completed);
    } else if (filter === "completed") {
      filtered = filtered.filter((t) => t.completed);
    }

    // Apply search
    if (searchTerm) {
      filtered = filtered.filter((t) =>
        t.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }
);

export const selectTodosStats = createSelector([selectTodos], (todos) => ({
  total: todos.length,
  completed: todos.filter((t) => t.completed).length,
  active: todos.filter((t) => !t.completed).length,
  highPriority: todos.filter((t) => t.priority === "high" && !t.completed)
    .length,
}));

export default todosSlice.reducer;
