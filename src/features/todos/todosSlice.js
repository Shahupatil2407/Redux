import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Simulated async fetch
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  // simulate network delay
  await new Promise((r) => setTimeout(r, 500));
  return [
    { id: 1, text: "Learn Redux Toolkit", completed: false },
    { id: 2, text: "Build a sample app", completed: true },
  ];
});

const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [], status: "idle", error: null },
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

export const { addTodo, editTodo, toggleTodo } = todosSlice.actions;

export const selectTodos = (state) => state.todos.items;
export const selectTodosStatus = (state) => state.todos.status;

export default todosSlice.reducer;
